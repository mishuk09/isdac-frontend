import { StyleSheet, View } from "react-native";
import { SearchInput } from "@/components/search-input";
import { ServerSelect } from "@/components/server-select";
import { spacing } from "@/constants/layout";

type Props = {
  search: string;
  onSearch: (text: string) => void;
  /** The zone id. An empty text means all zones. */
  zone: string;
  onZone: (zone: string) => void;
  /** Set this when the list has only one zone */
  hideZone?: boolean;
};

/** Search by name on the left and the zone on the right. */
export function MemberFilters({ search, onSearch, zone, onZone, hideZone = false }: Props) {
  return (
    <View style={styles.row}>
      <View style={styles.search}>
        <SearchInput placeholder="Search by name" value={search} onChange={onSearch} />
      </View>
      {!hideZone && (
        <View style={styles.zone}>
          <ServerSelect
            list="zones"
            label="Zone"
            hideLabel
            placeholder="All zones"
            allLabel="All zones"
            field={{ value: zone, onChangeText: onZone, error: undefined }}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", gap: spacing.sm },
  search: { flex: 1 },
  zone: { width: 136 },
});
