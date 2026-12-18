import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";
import type { User } from "@/store/auth-store";

export type Tokens = { accessToken: string; refreshToken: string };

const TOKENS = "isdac-tokens";
const USER = "isdac-user";

// Phones keep the login encrypted. Secure storage does not exist in a browser,
// so the web preview (used only for development) keeps it in localStorage.
const isWeb = Platform.OS === "web";

async function read<T>(key: string): Promise<T | null> {
  const saved = isWeb ? localStorage.getItem(key) : await SecureStore.getItemAsync(key);
  return saved ? JSON.parse(saved) : null;
}

async function write(key: string, value: object) {
  const text = JSON.stringify(value);
  if (isWeb) localStorage.setItem(key, text);
  else await SecureStore.setItemAsync(key, text);
}

async function remove(key: string) {
  if (isWeb) localStorage.removeItem(key);
  else await SecureStore.deleteItemAsync(key);
}

export const getTokens = () => read<Tokens>(TOKENS);
export const saveTokens = (tokens: Tokens) => write(TOKENS, tokens);
export const clearTokens = () => remove(TOKENS);

// The last known profile, so the app can show it before the server answers
export const getSavedUser = () => read<User>(USER);
export const saveUser = (user: User) => write(USER, user);
export const clearSavedUser = () => remove(USER);
