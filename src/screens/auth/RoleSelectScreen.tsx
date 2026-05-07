import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, fonts, radii, spacing, shadow } from "../../theme";

export default function RoleSelectScreen({ navigation }: any) {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.ornamentRight} />

      <View style={styles.logoWrap}>
        <View style={styles.logoRing}>
          <Image
            source={require("../../../assets/icon.png")}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>
      </View>

      <Text style={styles.brand}>Tailor Connect</Text>
      <View style={styles.divider} />

      <Text style={styles.title}>How would you like to use the app?</Text>
      <Text style={styles.subtitle}>Pick the option that fits you best</Text>

      <TouchableOpacity
        style={[styles.roleCard, styles.customerCard]}
        onPress={() => navigation.navigate("CustomerBrowse")}
        activeOpacity={0.85}
      >
        <View style={[styles.roleIconCircle, { backgroundColor: colors.primary }]}>
          <Ionicons name="search" size={32} color={colors.surface} />
        </View>
        <View style={styles.roleTextContainer}>
          <Text style={styles.roleTitle}>I'm a Customer</Text>
          <Text style={styles.roleDesc}>Find a trusted tailor in Hyderabad</Text>
        </View>
        <View style={styles.chevWrap}>
          <Ionicons name="chevron-forward" size={20} color={colors.primary} />
        </View>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.roleCard, styles.tailorCard]}
        onPress={() => navigation.navigate("Login", { role: "tailor" })}
        activeOpacity={0.85}
      >
        <View style={[styles.roleIconCircle, { backgroundColor: colors.accent }]}>
          <Ionicons name="cut" size={28} color={colors.surface} />
        </View>
        <View style={styles.roleTextContainer}>
          <Text style={styles.roleTitle}>I'm a Tailor</Text>
          <Text style={styles.roleDesc}>Grow your tailoring business</Text>
        </View>
        <View style={[styles.chevWrap, { backgroundColor: colors.accentSoft }]}>
          <Ionicons name="chevron-forward" size={20} color={colors.accent} />
        </View>
      </TouchableOpacity>

      <View style={styles.footerNote}>
        <Ionicons name="sparkles" size={14} color={colors.gold} />
        <Text style={styles.footerText}>Now serving Hyderabad's finest tailors</Text>
        <Ionicons name="sparkles" size={14} color={colors.gold} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  content: {
    alignItems: "center",
    paddingTop: 70,
    paddingHorizontal: 25,
    paddingBottom: 40,
  },
  ornamentRight: {
    position: "absolute",
    top: -80,
    right: -80,
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: colors.primarySoft,
    opacity: 0.55,
  },
  logoWrap: {
    marginBottom: spacing.lg,
  },
  logoRing: {
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: colors.gold,
    ...shadow.card,
  },
  logo: {
    width: 92,
    height: 92,
    borderRadius: 22,
  },
  brand: {
    fontFamily: fonts.heading,
    fontSize: 28,
    color: colors.primaryDeep,
    letterSpacing: 0.3,
  },
  divider: {
    width: 50,
    height: 2,
    backgroundColor: colors.gold,
    marginVertical: spacing.sm,
    borderRadius: 1,
  },
  title: {
    fontFamily: fonts.heading,
    fontSize: 22,
    color: colors.text,
    textAlign: "center",
    marginTop: spacing.md,
  },
  subtitle: {
    fontFamily: fonts.body,
    fontSize: 14,
    color: colors.textMuted,
    textAlign: "center",
    marginTop: 4,
    marginBottom: spacing.xl,
  },
  roleCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
    width: "100%",
    borderWidth: 1.5,
    ...shadow.card,
  },
  customerCard: {
    borderColor: colors.primarySoft,
  },
  tailorCard: {
    borderColor: colors.accentSoft,
  },
  roleIconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    marginRight: spacing.md,
  },
  roleTextContainer: {
    flex: 1,
  },
  roleTitle: {
    fontFamily: fonts.bodyBold,
    fontSize: 17,
    color: colors.text,
  },
  roleDesc: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: colors.textMuted,
    marginTop: 3,
  },
  chevWrap: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.primarySoft,
    alignItems: "center",
    justifyContent: "center",
  },
  footerNote: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: spacing.xl,
  },
  footerText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 12,
    color: colors.gold,
    letterSpacing: 0.6,
  },
});
