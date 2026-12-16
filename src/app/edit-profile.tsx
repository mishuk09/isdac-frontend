import { Redirect, router } from "expo-router";
import { StyleSheet, View } from "react-native";
import { AvatarEditor } from "@/components/avatar-editor";
import { Button } from "@/components/button";
import { ErrorText } from "@/components/error-text";
import { ProfileFields } from "@/components/profile-fields";
import { Screen } from "@/components/screen";
import { spacing } from "@/constants/layout";
import { useForm } from "@/hooks/use-form";
import { useSubmit } from "@/hooks/use-submit";
import { useAuth, type User } from "@/store/auth-store";
import { fromIsoDate, toIsoDate } from "@/utils/date";
import { checkProfile } from "@/utils/validation";

// Edit profile screen. Only for logged-in people.
export default function EditProfile() {
  const user = useAuth((state) => state.user);
  if (!user) return <Redirect href="/profile" />;

  return (
    <Screen>
      <AvatarEditor user={user} size={112} />
      <DetailsForm user={user} />
    </Screen>
  );
}

// Changes the username, date of birth and zone
function DetailsForm({ user }: { user: User }) {
  const updateProfile = useAuth((state) => state.updateProfile);
  const { values, field, validate } = useForm(
    {
      username: user.username,
      dateOfBirth: fromIsoDate(user.dateOfBirth),
      zone: user.zone?.id ?? "",
    },
    checkProfile,
  );

  const { submit, isSubmitting, error } = useSubmit(async () => {
    const dateOfBirth = toIsoDate(values.dateOfBirth);
    if (!validate() || !dateOfBirth) return;

    await updateProfile({ ...values, dateOfBirth });
    router.dismissTo("/profile");
  });

  return (
    <View style={styles.form}>
      <ProfileFields
        username={field("username")}
        dateOfBirth={field("dateOfBirth")}
        zone={field("zone")}
      />
      <ErrorText message={error} />
      <Button
        title={isSubmitting ? "Please wait..." : "Save"}
        onPress={submit}
        disabled={isSubmitting}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  form: { gap: spacing.md },
});
