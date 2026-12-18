import Constants from "expo-constants";
import { clearTokens, getTokens, saveTokens } from "@/services/session-storage";

// In development the server runs on the same computer as Expo, so we reuse
// that computer's address. For a real release, set EXPO_PUBLIC_API_URL.
const computerAddress = Constants.expoConfig?.hostUri?.split(":")[0] ?? "localhost";
const API_URL = process.env.EXPO_PUBLIC_API_URL ?? `http://${computerAddress}:4000`;

const TIMEOUT = 15_000;
const UPLOAD_TIMEOUT = 60_000;

/** An error with a message that can be shown on the screen. Status 0 means no connection. */
export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

type Options = { method?: "GET" | "POST" | "PATCH" | "PUT" | "DELETE"; body?: object };

// Sends one request and returns the JSON answer
async function send<T>(path: string, options: Options, accessToken?: string): Promise<T> {
  const controller = new AbortController();
  // Files are sent as FormData, everything else as JSON
  const isUpload = options.body instanceof FormData;
  const timer = setTimeout(() => controller.abort(), isUpload ? UPLOAD_TIMEOUT : TIMEOUT);

  try {
    const response = await fetch(API_URL + path, {
      method: options.method ?? "GET",
      headers: {
        // For uploads, fetch adds the right content type by itself
        ...(!isUpload && { "Content-Type": "application/json" }),
        ...(accessToken && { Authorization: `Bearer ${accessToken}` }),
      },
      body: options.body instanceof FormData ? options.body : JSON.stringify(options.body),
      signal: controller.signal,
    });

    // Some answers, such as logout, have no content
    const text = await response.text();
    const data = text ? JSON.parse(text) : undefined;
    if (!response.ok) throw new ApiError(response.status, data?.message ?? "Something went wrong");
    return data;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new ApiError(0, "Cannot reach the server. Check your connection.");
  } finally {
    clearTimeout(timer);
  }
}

/** Calls the server. When the access token is too old, it gets a new one and tries again. */
export async function api<T>(path: string, options: Options = {}): Promise<T> {
  const tokens = await getTokens();

  try {
    return await send<T>(path, options, tokens?.accessToken);
  } catch (error) {
    const isExpired = error instanceof ApiError && error.status === 401 && tokens;
    if (!isExpired) throw error;
  }

  const accessToken = await refreshAccessToken(tokens.refreshToken);
  return send<T>(path, options, accessToken);
}

async function refreshAccessToken(refreshToken: string) {
  try {
    const body = { refreshToken };
    const data = await send<{ accessToken: string }>("/auth/refresh", { method: "POST", body });
    await saveTokens({ accessToken: data.accessToken, refreshToken });
    return data.accessToken;
  } catch (error) {
    // 401 means the login has ended, so forget it
    if (error instanceof ApiError && error.status === 401) await clearTokens();
    throw error;
  }
}
