import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useAuth } from "../../context/AuthContext";
import { logout } from "../../services/authService";
import { HYDERABAD_AREAS, HYDERABAD_CITY_LABEL } from "../../utils/hyderabad";
import { colors, fonts, radii, shadow, spacing } from "../../theme";

export default function SearchTailorsScreen({ navigation }: any) {
  const { userProfile, firebaseUser } = useAuth();

  const openAllHyderabad = () => navigation.navigate("TailorList", { area: null });
  const openArea = (area: string) =>
    navigation.navigate("TailorList", { area: area.toLowerCase() });

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Image
            source={require("../../../assets/icon.png")}
            style={styles.headerLogo}
          />
          <View>
            <Text style={styles.greeting}>
              Namaste{userProfile ? `, ${userProfile.displayName?.split(" ")[0]}` : ""}!
            </Text>
            <Text style={styles.subtitle}>Find your perfect tailor</Text>
          </View>
        </View>
        {firebaseUser ? (
          <TouchableOpacity style={styles.iconButton} onPress={logout}>
            <Ionicons name="log-out-outline" size={22} color={colors.error} />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={[styles.iconButton, { backgroundColor: colors.primarySoft }]}
            onPress={() => navigation.navigate("Login")}
          >
            <Ionicons name="person-circle-outline" size={26} color={colors.primaryDeep} />
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.heroCard}>
        <View style={styles.heroPattern} />
        <View style={styles.heroContent}>
          <View style={styles.heroBadge}>
            <Ionicons name="sparkles" size={12} color={colors.gold} />
            <Text style={styles.heroBadgeText}>Trusted by Hyderabad</Text>
          </View>
          <Text style={styles.heroTitle}>{HYDERABAD_CITY_LABEL}</Text>
          <Text style={styles.heroSub}>
            Discover skilled tailors across the city
          </Text>
          <TouchableOpacity style={styles.browseAllButton} onPress={openAllHyderabad}>
            <Ionicons name="search" size={18} color={colors.surface} />
            <Text style={styles.browseAllText}>Browse all tailors</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Pick your area</Text>
        <View style={styles.sectionDivider} />
      </View>
      <Text style={styles.sectionHint}>Tap a locality to see tailors near you</Text>

      <View style={styles.areaGrid}>
        {HYDERABAD_AREAS.map((area) => (
          <TouchableOpacity
            key={area}
            style={styles.areaChip}
            onPress={() => openArea(area)}
            activeOpacity={0.8}
          >
            <Ionicons name="location" size={13} color={colors.accent} />
            <Text style={styles.areaChipText}>{area}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.helpCard}>
        <View style={styles.helpIcon}>
          <Ionicons name="bulb" size={20} color={colors.primaryDeep} />
        </View>
        <View style={styles.helpTextContainer}>
          <Text style={styles.helpTitle}>How it works</Text>
          <Text style={styles.helpText}>
            1. Pick your area in Hyderabad{"\n"}
            2. Compare prices, ratings & delivery time{"\n"}
            3. Place your order and track it{"\n"}
            4. Chat with your tailor anytime
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  content: { padding: spacing.lg, paddingBottom: 40 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.lg,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  headerLogo: {
    width: 42,
    height: 42,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: colors.gold,
  },
  greeting: {
    fontFamily: fonts.heading,
    fontSize: 22,
    color: colors.text,
  },
  subtitle: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: colors.textMuted,
    marginTop: 1,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.surface,
    justifyContent: "center",
    alignItems: "center",
    ...shadow.card,
  },
  heroCard: {
    backgroundColor: colors.primaryDeep,
    borderRadius: radii.xl,
    overflow: "hidden",
    marginBottom: spacing.xl,
    ...shadow.raised,
  },
  heroPattern: {
    position: "absolute",
    top: -40,
    right: -40,
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: colors.primary,
    opacity: 0.4,
  },
  heroContent: {
    padding: spacing.xl,
  },
  heroBadge: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "rgba(255,255,255,0.18)",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: radii.pill,
    marginBottom: spacing.sm,
  },
  heroBadgeText: {
    fontFamily: fonts.bodyMedium,
    color: colors.goldSoft,
    fontSize: 11,
    letterSpacing: 0.5,
  },
  heroTitle: {
    fontFamily: fonts.heading,
    fontSize: 36,
    color: colors.surface,
    letterSpacing: 0.5,
  },
  heroSub: {
    fontFamily: fonts.body,
    fontSize: 14,
    color: colors.goldSoft,
    marginTop: 4,
    marginBottom: spacing.lg,
  },
  browseAllButton: {
    flexDirection: "row",
    backgroundColor: colors.gold,
    height: 48,
    borderRadius: radii.md,
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: spacing.lg,
    alignSelf: "flex-start",
  },
  browseAllText: {
    fontFamily: fonts.bodyBold,
    color: colors.primaryDeep,
    fontSize: 15,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 4,
  },
  sectionTitle: {
    fontFamily: fonts.heading,
    fontSize: 20,
    color: colors.text,
  },
  sectionDivider: {
    flex: 1,
    height: 1,
    backgroundColor: colors.gold,
    opacity: 0.4,
  },
  sectionHint: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: colors.textMuted,
    marginBottom: spacing.md,
  },
  areaGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: spacing.xl,
  },
  areaChip: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surface,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: radii.pill,
    gap: 5,
    borderWidth: 1,
    borderColor: colors.border,
  },
  areaChipText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    color: colors.text,
  },
  helpCard: {
    flexDirection: "row",
    backgroundColor: colors.surfaceAlt,
    borderRadius: radii.lg,
    padding: spacing.md,
    gap: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  helpIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.gold,
    alignItems: "center",
    justifyContent: "center",
  },
  helpTextContainer: { flex: 1 },
  helpTitle: {
    fontFamily: fonts.bodyBold,
    fontSize: 15,
    color: colors.primaryDeep,
    marginBottom: 4,
  },
  helpText: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: colors.text,
    lineHeight: 20,
  },
});
