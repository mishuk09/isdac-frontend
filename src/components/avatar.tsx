import { useState } from "react";
import { Image, StyleSheet, View } from "react-native";
import { AppText } from "@/components/app-text";
import { Icon } from "@/components/icon";
import { colors } from "@/constants/colors";
import { radius } from "@/constants/layout";
import type { User } from "@/store/auth-store";

type Props = { user: User | null; size?: number };

/** Round profile picture: the photo, or the first letter of the name, or an icon for guests. */
export function Avatar({ user, size = 44 }: Props) {
  // Remember which photo failed, so a new photo gets a fresh try
  const [failedUrl, setFailedUrl] = useState<string>();
  const photoUrl = user?.avatarUrl;

  if (photoUrl && photoUrl !== failedUrl) {
    return (
      <Image
        key={photoUrl}
        source={{ uri: photoUrl }}
        accessibilityLabel="Profile picture"
        style={[styles.circle, { width: size, height: size, borderRadius: size / 2 }]}
        onError={({ nativeEvent }) => {
          // The reason appears in the Expo terminal
          console.warn("Could not load the profile picture:", nativeEvent.error);
          setFailedUrl(photoUrl);
        }}
      />
    );
  }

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
    </View>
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
});
