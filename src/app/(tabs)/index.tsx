import { router } from "expo-router";
import { Pressable, ScrollView, StyleSheet, View } from "react-native";
import { AppText } from "@/components/app-text";
import { Avatar } from "@/components/avatar";
import { Card } from "@/components/card";
import { IconRow } from "@/components/icon-row";
import { MyReportCard } from "@/components/my-report-card";
import { PrayerTimeCard } from "@/components/prayer-time-card";
import { QuickAction } from "@/components/quick-action";
import { Screen } from "@/components/screen";
import { Section } from "@/components/section";
import {
  featuredVerse,
  quickActions,
  sampleAnnouncements,
  sampleEvents,
} from "@/constants/home-data";
import { spacing } from "@/constants/layout";
import { useTheme } from "@/hooks/use-theme";
import { useAuth } from "@/store/auth-store";
import { showComingSoon } from "@/utils/coming-soon";

// Home screen
export default function Home() {
  const theme = useTheme();
  const user = useAuth((state) => state.user);

  return (
    <Screen safeTop>
      {/* Greeting and profile button */}
      <View style={styles.header}>
        <View style={styles.greeting}>
          <AppText variant="title">Assalamu Alaikum</AppText>
          <AppText variant="small">Islamic Dawah Circle Malaysia</AppText>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Open profile"
          onPress={() => router.navigate("/profile")}
        >
          <Avatar user={user} />
        </Pressable>
      </View>

      <PrayerTimeCard />

      <View style={styles.actions}>
        {quickActions.map((action) => (
          <QuickAction
            key={action.label}
            label={action.label}
            icon={action.icon}
            onPress={() => (action.href ? router.push(action.href) : showComingSoon(action.label))}
          />
        ))}
      </View>

      <MyReportCard />

      <Section title="Upcoming events">
        {/* Cards scroll sideways and reach the edges of the screen */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.events}
          contentContainerStyle={styles.eventsContent}
        >
          {sampleEvents.map((event) => (
            <Card key={event.id} style={styles.event}>
              <AppText variant="heading">{event.title}</AppText>
              <IconRow icon="schedule" text={event.date} />
              <IconRow icon="location_on" text={event.place} />
            </Card>
          ))}
        </ScrollView>
      </Section>

      <Section title="From the Quran">
        <Card style={styles.verse}>
          <AppText color={theme.title} style={styles.arabic}>
            {featuredVerse.arabic}
          </AppText>
          <AppText style={styles.centered}>{featuredVerse.translation}</AppText>
          <AppText variant="small">{featuredVerse.reference}</AppText>
        </Card>
      </Section>

      <Section title="Announcements">
        {sampleAnnouncements.map((item) => (
          <Card key={item.id}>
            <AppText style={styles.bold}>{item.title}</AppText>
            <AppText variant="small">{item.message}</AppText>
          </Card>
        ))}
      </Section>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", gap: spacing.md },
  greeting: { flex: 1 },
  actions: { flexDirection: "row" },
  events: { marginHorizontal: -spacing.md },
  eventsContent: { paddingHorizontal: spacing.md, gap: spacing.sm + spacing.xs },
  event: { width: 240 },
  verse: { alignItems: "center", gap: spacing.sm },
  arabic: { fontSize: 24, lineHeight: 46, textAlign: "center", writingDirection: "rtl" },
  centered: { textAlign: "center" },
  bold: { fontWeight: "600" },
});
