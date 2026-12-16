import { ActivityIndicator, Pressable, StyleSheet, View } from "react-native";
import { Avatar } from "@/components/avatar";
import { ErrorText } from "@/components/error-text";
import { Icon } from "@/components/icon";
import { colors } from "@/constants/colors";
import { radius, spacing } from "@/constants/layout";
import { useSubmit } from "@/hooks/use-submit";
import { useTheme } from "@/hooks/use-theme";
import { useAuth, type User } from "@/store/auth-store";
import { pickPhoto } from "@/utils/pick-photo";

type Props = { user: User; size: number };

/** Profile picture with a small camera icon. Touch it to choose a new photo from the gallery. */
export function AvatarEditor({ user, size }: Props) {
  const theme = useTheme();
  const uploadAvatar = useAuth((state) => state.uploadAvatar);

  // The new photo is saved right away
  const { submit, isSubmitting, error } = useSubmit(async () => {
    const photo = await pickPhoto();
    if (photo) await uploadAvatar(photo);
  });

  return (
    <View style={styles.container}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Change profile picture"
        onPress={submit}
        disabled={isSubmitting}
      >
        <Avatar user={user} size={size} />
        <View style={[styles.badge, { borderColor: theme.background }]}>
          {isSubmitting ? (
            <ActivityIndicator size="small" color={colors.textOnPrimary} />
          ) : (
            <Icon name="photo_camera" color={colors.textOnPrimary} size={18} />
          )}
        </View>
      </Pressable>
      <ErrorText message={error} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: "center", gap: spacing.sm },
  // Sits on the bottom right edge of the photo
  badge: {
    position: "absolute",
    right: 0,
    bottom: 0,
    width: 36,
    height: 36,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radius.full,
    borderWidth: 2,
    backgroundColor: colors.primaryLight,
  },
});
