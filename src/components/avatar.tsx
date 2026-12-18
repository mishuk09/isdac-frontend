import { useEffect, useState } from "react";
import { Image, StyleSheet, View } from "react-native";
import { AppText } from "@/components/app-text";
import { Icon } from "@/components/icon";
import { colors } from "@/constants/colors";
import { radius } from "@/constants/layout";
import type { User } from "@/store/auth-store";

type Props = { user: Pick<User, "username" | "avatarUrl"> | null; size?: number };

/** Round profile picture: the photo, or the first letter of the name, or an icon for guests. */
export function Avatar({ user, size = 44 }: Props) {
  return (
    <View style={[styles.circle, { width: size, height: size }]}>
      {user ? (
        <AppText
          color={colors.textOnPrimary}
          style={[styles.letter, { fontSize: size * 0.45, lineHeight: size * 0.6 }]}
        >
          {Array.from(user.username)[0]?.toUpperCase()}
        </AppText>
      ) : (
        <Icon name="person" color={colors.textOnPrimary} size={size * 0.6} />
      )}
      {/* Covers the letter once it is loaded, so the circle is never empty.
          The key gives a new photo a fresh start. */}
      {user?.avatarUrl && <Photo key={user.avatarUrl} url={user.avatarUrl} size={size} />}
    </View>
  );
}

const MAX_RETRIES = 3;
const RETRY_DELAY = 2000;

// The photo itself. After an error, such as a weak connection, it tries again a few times.
function Photo({ url, size }: { url: string; size: number }) {
  const [retries, setRetries] = useState(0);
  const [hasFailed, setHasFailed] = useState(false);

  useEffect(() => {
    if (!hasFailed || retries >= MAX_RETRIES) return;
    const timer = setTimeout(() => {
      setRetries(retries + 1);
      setHasFailed(false);
    }, RETRY_DELAY);
    return () => clearTimeout(timer);
  }, [hasFailed, retries]);

  if (hasFailed) return null;
  return (
    <Image
      source={{ uri: url }}
      accessibilityLabel="Profile picture"
      style={[styles.photo, { width: size, height: size, borderRadius: size / 2 }]}
      onError={({ nativeEvent }) => {
        // The reason appears in the Expo terminal
        console.warn("Could not load the profile picture:", nativeEvent.error);
        setHasFailed(true);
      }}
    />
  );
}

const styles = StyleSheet.create({
  circle: {
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radius.full,
    backgroundColor: colors.primary,
  },
  letter: { fontWeight: "700" },
  photo: { position: "absolute", top: 0, left: 0 },
});
