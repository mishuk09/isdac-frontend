import { create } from "zustand";
import { api } from "@/services/api";
import { registerForPush } from "@/services/push-notifications";
import { clearTokens, getTokens, saveTokens, type Tokens } from "@/services/token-storage";

// These types match the answers from toPublicUser in server/src/models/user.ts
export type Zone = { id: string; name: string; note: string };

export type User = {
  id: string;
  username: string;
  email: string;
  dateOfBirth: string; // YYYY-MM-DD
  zone?: Zone;
  avatarUrl: string | null;
  role: "user" | "admin" | "super_admin";
};

export type ProfileData = {
  username: string;
  dateOfBirth: string; // YYYY-MM-DD
  zone: string; // zone id
};

export type RegisterData = ProfileData & { email: string; password: string };

type Session = Tokens & { user: User };

type AuthState = {
  /** null means nobody is logged in */
  user: User | null;
  restore: () => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (data: ProfileData) => Promise<void>;
  uploadAvatar: (photo: Blob) => Promise<void>;
};

/** Who is logged in. Use it in any screen: useAuth((state) => state.user) */
export const useAuth = create<AuthState>((set) => {
  // Remembers the login on this phone
  async function startSession({ user, accessToken, refreshToken }: Session) {
    await saveTokens({ accessToken, refreshToken });
    set({ user });
    void registerForPush();
  }

  return {
    user: null,

    // Called when the app opens, so people stay logged in
    restore: async () => {
      try {
        if (!(await getTokens())) return;
        const { user } = await api<{ user: User }>("/users/me");
        set({ user });
        void registerForPush();
      } catch {
        // No connection or the login has ended: continue as a guest
      }
    },

    login: async (email, password) => {
      const body = { email, password };
      await startSession(await api<Session>("/auth/login", { method: "POST", body }));
    },

    register: async (data) => {
      await startSession(await api<Session>("/auth/register", { method: "POST", body: data }));
    },

    logout: async () => {
      try {
        await api("/auth/logout", { method: "POST" });
      } catch {
        // Log out on this phone even when the server cannot be reached
      }
      await clearTokens();
      set({ user: null });
    },

    updateProfile: async (data) => {
      const { user } = await api<{ user: User }>("/users/me", { method: "PATCH", body: data });
      set({ user });
    },

    uploadAvatar: async (photo) => {
      const body = new FormData();
      body.append("avatar", photo);
      const { user } = await api<{ user: User }>("/users/me/avatar", { method: "PUT", body });
      set({ user });
    },
  };
});
