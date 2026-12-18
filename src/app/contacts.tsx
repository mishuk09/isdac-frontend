import { Redirect } from "expo-router";
import { useState } from "react";
import { StyleSheet, View } from "react-native";
import { AppText } from "@/components/app-text";
import { ContactCard, type Contact } from "@/components/contact-card";
import { GradientCard } from "@/components/gradient-card";
import { Icon } from "@/components/icon";
import { MemberFilters } from "@/components/member-filters";
import { PagedList } from "@/components/paged-list";
import { colors } from "@/constants/colors";
import { spacing } from "@/constants/layout";
import { useDebounced } from "@/hooks/use-debounced";
import { useAuth } from "@/store/auth-store";

// Contacts screen. Only for logged-in people, because it shows phone numbers.
export default function Contacts() {
  const user = useAuth((state) => state.user);
  if (!user) return <Redirect href="/login" />;
  return <ContactList />;
}

function ContactList() {
  const [search, setSearch] = useState("");
  const [zone, setZone] = useState(""); // "" means all zones
  const name = encodeURIComponent(useDebounced(search.trim()));

  return (
    <PagedList<Contact>
      path={`/users/contacts?search=${name}&zone=${zone}`}
      renderItem={(contact) => <ContactCard contact={contact} />}
      header={
        <>
          <Headline />
          <MemberFilters search={search} onSearch={setSearch} zone={zone} onZone={setZone} />
        </>
      }
    />
  );
}

// Green card at the top of the page
function Headline() {
  return (
    <GradientCard>
      <View style={styles.row}>
        <View style={styles.text}>
          <AppText variant="title" color={colors.textOnPrimary}>
            Stay connected
          </AppText>
          <AppText color={colors.textLight}>
            Find ISDAC members from every zone and reach them on WhatsApp.
          </AppText>
        </View>
        <Icon name="groups" color={colors.accent} size={64} />
      </View>
    </GradientCard>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: spacing.md },
  text: { flex: 1, gap: spacing.xs },
});
