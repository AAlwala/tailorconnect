import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { TailorProfile } from "../types";
import StarRating from "./StarRating";
import { colors, fonts, radii, shadow, spacing, formatINR } from "../theme";
import { formatAreaLabel } from "../utils/hyderabad";

interface TailorCardProps {
  tailor: TailorProfile;
  onPress: () => void;
}

export default function TailorCard({ tailor, onPress }: TailorCardProps) {
  const prices = Object.values(tailor.pricing);
  const minPrice = prices.length > 0 ? Math.min(...prices) : 0;

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
      <View style={styles.row}>
        {tailor.photoURL ? (
          <Image source={{ uri: tailor.photoURL }} style={styles.photo} />
        ) : (
          <View style={styles.photoPlaceholder}>
            <Text style={styles.photoInitial}>
              {tailor.name.charAt(0).toUpperCase()}
            </Text>
          </View>
        )}
        <View style={styles.info}>
          <Text style={styles.name} numberOfLines={1}>
            {tailor.name}
          </Text>
          <View style={styles.ratingRow}>
            <StarRating rating={tailor.avgRating} size={14} />
            <Text style={styles.ratingText}>
              {tailor.avgRating.toFixed(1)} ({tailor.reviewCount})
            </Text>
          </View>
          <View style={styles.locationRow}>
            <Ionicons name="location-outline" size={13} color={colors.accent} />
            <Text style={styles.location} numberOfLines={1}>
              {formatAreaLabel(tailor.area || "")}
            </Text>
          </View>
          <View style={styles.detailRow}>
            <View style={[styles.detailChip, { backgroundColor: colors.primarySoft }]}>
              <Ionicons name="pricetag" size={11} color={colors.primaryDeep} />
              <Text style={[styles.chipText, { color: colors.primaryDeep }]}>
                From {minPrice > 0 ? formatINR(minPrice) : "—"}
              </Text>
            </View>
            <View style={[styles.detailChip, { backgroundColor: colors.goldSoft }]}>
              <Ionicons name="time" size={11} color={colors.primaryDeep} />
              <Text style={[styles.chipText, { color: colors.primaryDeep }]}>
                {tailor.deliveryDays} day{tailor.deliveryDays !== 1 ? "s" : ""}
              </Text>
            </View>
          </View>
        </View>
        <Ionicons name="chevron-forward" size={20} color={colors.textSoft} />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    padding: spacing.md,
    marginHorizontal: spacing.md,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadow.card,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  photo: {
    width: 68,
    height: 68,
    borderRadius: 34,
    marginRight: 14,
    borderWidth: 2,
    borderColor: colors.gold,
  },
  photoPlaceholder: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: colors.primary,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
    borderWidth: 2,
    borderColor: colors.gold,
  },
  photoInitial: {
    fontFamily: fonts.heading,
    color: colors.surface,
    fontSize: 28,
  },
  info: {
    flex: 1,
  },
  name: {
    fontFamily: fonts.bodyBold,
    fontSize: 17,
    color: colors.text,
    textTransform: "capitalize",
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
    gap: 5,
  },
  ratingText: {
    fontFamily: fonts.body,
    fontSize: 12,
    color: colors.textMuted,
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 3,
    gap: 4,
  },
  location: {
    fontFamily: fonts.bodyMedium,
    fontSize: 12,
    color: colors.accent,
  },
  detailRow: {
    flexDirection: "row",
    marginTop: 8,
    gap: 8,
  },
  detailChip: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: radii.pill,
    gap: 4,
  },
  chipText: {
    fontFamily: fonts.bodyBold,
    fontSize: 12,
  },
});
