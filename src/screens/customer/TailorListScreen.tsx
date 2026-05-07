import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import { searchHyderabadTailors } from "../../services/tailorService";
import { TailorProfile } from "../../types";
import TailorCard from "../../components/TailorCard";
import EmptyState from "../../components/EmptyState";
import { formatAreaLabel } from "../../utils/hyderabad";
import { colors, fonts, radii, spacing } from "../../theme";

type SortOption = "rating" | "priceLow" | "priceHigh" | "delivery";

export default function TailorListScreen({ route, navigation }: any) {
  const area: string | null = route.params?.area ?? null;
  const [tailors, setTailors] = useState<TailorProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState<SortOption>("rating");

  useEffect(() => {
    const fetchTailors = async () => {
      try {
        const results = await searchHyderabadTailors(area ?? undefined);
        setTailors(results);
      } catch (error: any) {
        console.error("Error fetching tailors:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchTailors();
  }, [area]);

  const sortedTailors = [...tailors].sort((a, b) => {
    switch (sortBy) {
      case "rating":
        return b.avgRating - a.avgRating;
      case "priceLow": {
        const aMin = Math.min(...Object.values(a.pricing), Infinity);
        const bMin = Math.min(...Object.values(b.pricing), Infinity);
        return aMin - bMin;
      }
      case "priceHigh": {
        const aMax = Math.max(...Object.values(a.pricing), 0);
        const bMax = Math.max(...Object.values(b.pricing), 0);
        return bMax - aMax;
      }
      case "delivery":
        return a.deliveryDays - b.deliveryDays;
      default:
        return 0;
    }
  });

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  const headerLabel = area ? formatAreaLabel(area) : "Hyderabad";

  return (
    <View style={styles.container}>
      <View style={styles.headerWrap}>
        <Text style={styles.headerEyebrow}>Tailors in</Text>
        <Text style={styles.header}>{headerLabel}</Text>
        <View style={styles.headerDivider} />
        <Text style={styles.headerCount}>
          {sortedTailors.length} tailor{sortedTailors.length !== 1 ? "s" : ""} found
        </Text>
      </View>

      <View style={styles.filterBar}>
        {(
          [
            { key: "rating", label: "Top rated" },
            { key: "priceLow", label: "Price ↑" },
            { key: "priceHigh", label: "Price ↓" },
            { key: "delivery", label: "Fastest" },
          ] as { key: SortOption; label: string }[]
        ).map((item) => (
          <TouchableOpacity
            key={item.key}
            style={[
              styles.filterChip,
              sortBy === item.key && styles.filterChipActive,
            ]}
            onPress={() => setSortBy(item.key)}
          >
            <Text
              style={[
                styles.filterText,
                sortBy === item.key && styles.filterTextActive,
              ]}
            >
              {item.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {sortedTailors.length === 0 ? (
        <EmptyState
          icon="cut-outline"
          title="No tailors here yet"
          message={
            area
              ? `We're still onboarding tailors in ${headerLabel}. Try browsing all of Hyderabad.`
              : "We're onboarding tailors across Hyderabad. Check back soon."
          }
          actionLabel={area ? "Browse all of Hyderabad" : undefined}
          onAction={
            area
              ? () => navigation.setParams({ area: null })
              : undefined
          }
        />
      ) : (
        <FlatList
          data={sortedTailors}
          keyExtractor={(item) => item.uid}
          renderItem={({ item }) => (
            <TailorCard
              tailor={item}
              onPress={() =>
                navigation.navigate("TailorProfile", { tailorId: item.uid })
              }
            />
          )}
          contentContainerStyle={{ paddingTop: 8, paddingBottom: 20 }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.bg,
  },
  headerWrap: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
  },
  headerEyebrow: {
    fontFamily: fonts.bodyMedium,
    fontSize: 12,
    color: colors.textMuted,
    letterSpacing: 1.2,
    textTransform: "uppercase",
  },
  header: {
    fontFamily: fonts.heading,
    fontSize: 28,
    color: colors.text,
    marginTop: 2,
  },
  headerDivider: {
    width: 40,
    height: 2,
    backgroundColor: colors.gold,
    marginTop: 6,
    marginBottom: 8,
    borderRadius: 1,
  },
  headerCount: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: colors.accent,
  },
  filterBar: {
    flexDirection: "row",
    paddingHorizontal: spacing.lg,
    marginVertical: spacing.sm,
    gap: 8,
  },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: radii.pill,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  filterChipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  filterText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    color: colors.text,
  },
  filterTextActive: {
    color: colors.surface,
    fontFamily: fonts.bodyBold,
  },
});
