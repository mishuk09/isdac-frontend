import type { ReactElement, ReactNode } from "react";
import { FlatList, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AppText } from "@/components/app-text";
import { LoadStatus } from "@/components/load-status";
import { spacing } from "@/constants/layout";
import { usePagedList } from "@/hooks/use-paged-list";

type Props<T> = {
  /** The server address with its filters, such as "/users/contacts?search=ali" */
  path: string;
  /** Everything above the list, such as the search */
  header: ReactNode;
  renderItem: (item: T) => ReactElement;
};

/** A long list of members that loads more while scrolling. */
export function PagedList<T extends { id: string }>({ path, header, renderItem }: Props<T>) {
  const insets = useSafeAreaInsets();
  const { items, total, hasMore, hasError, loadMore } = usePagedList<T>(path);

  return (
    <FlatList
      data={items}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => renderItem(item)}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + spacing.lg }]}
      ListHeaderComponent={
        <View style={styles.header}>
          {header}
          <AppText variant="heading" accessibilityRole="header">
            {total ? `Members (${total})` : "Members"}
          </AppText>
        </View>
      }
      ListEmptyComponent={total === 0 ? <AppText>No members found.</AppText> : undefined}
      // After an error, wait for the "try again" button
      onEndReached={() => hasMore && !hasError && loadMore()}
      ListFooterComponent={
        hasMore || hasError ? <LoadStatus hasError={hasError} onRetry={loadMore} /> : undefined
      }
    />
  );
}

const styles = StyleSheet.create({
  content: { padding: spacing.md, paddingTop: spacing.sm, gap: spacing.sm + spacing.xs },
  header: { gap: spacing.sm + spacing.xs },
});
