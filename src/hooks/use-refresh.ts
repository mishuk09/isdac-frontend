import { useFocusEffect } from "expo-router";
import { useCallback } from "react";
import { AppState } from "react-native";

/** Runs `refresh` when the screen opens and when the person comes back to the app. */
export function useRefresh(refresh: () => void) {
  useFocusEffect(
    useCallback(() => {
      refresh();
      const listener = AppState.addEventListener("change", (state) => {
        if (state === "active") refresh();
      });
      return () => listener.remove();
    }, [refresh]),
  );
}
