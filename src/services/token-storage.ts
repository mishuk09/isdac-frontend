import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";

export type Tokens = { accessToken: string; refreshToken: string };

const KEY = "isdac-tokens";

// Phones keep the tokens encrypted. Secure storage does not exist in a browser,
// so the web preview (used only for development) keeps them in localStorage.
const isWeb = Platform.OS === "web";

export async function getTokens(): Promise<Tokens | null> {
  const saved = isWeb ? localStorage.getItem(KEY) : await SecureStore.getItemAsync(KEY);
  return saved ? JSON.parse(saved) : null;
}

export async function saveTokens(tokens: Tokens) {
  const value = JSON.stringify(tokens);
  if (isWeb) localStorage.setItem(KEY, value);
  else await SecureStore.setItemAsync(KEY, value);
}

export async function clearTokens() {
  if (isWeb) localStorage.removeItem(KEY);
  else await SecureStore.deleteItemAsync(KEY);
}
