import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  StatusBar,
  TouchableWithoutFeedback,
  Animated,
} from "react-native";
import { colors, fonts, spacing } from "../../theme";

export default function SplashScreen({ navigation }: any) {
  const fade = useRef(new Animated.Value(0)).current;
  const lift = useRef(new Animated.Value(20)).current;

  const goNext = () => navigation.replace("RoleSelect");

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fade, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.timing(lift, { toValue: 0, duration: 600, useNativeDriver: true }),
    ]).start();
    const timer = setTimeout(goNext, 2400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <TouchableWithoutFeedback onPress={goNext}>
      <View style={styles.container}>
        <StatusBar backgroundColor={colors.bg} barStyle="dark-content" />

        <View style={styles.ornamentTop} />
        <View style={styles.ornamentBottom} />

        <Animated.View
          style={[styles.center, { opacity: fade, transform: [{ translateY: lift }] }]}
        >
          <View style={styles.logoFrame}>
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
          <Text style={styles.tagline}>Crafted for Hyderabad</Text>
        </Animated.View>
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  ornamentTop: {
    position: "absolute",
    top: -120,
    right: -120,
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: colors.primarySoft,
    opacity: 0.55,
  },
  ornamentBottom: {
    position: "absolute",
    bottom: -100,
    left: -100,
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: colors.accentSoft,
    opacity: 0.5,
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing.xl,
  },
  logoFrame: {
    width: 200,
    height: 200,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.xl,
  },
  logoRing: {
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 3,
    borderColor: colors.gold,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 20,
    elevation: 10,
  },
  logo: {
    width: 130,
    height: 130,
    borderRadius: 26,
  },
  brand: {
    fontFamily: fonts.heading,
    fontSize: 38,
    color: colors.primaryDeep,
    letterSpacing: 0.5,
  },
  divider: {
    width: 60,
    height: 2,
    backgroundColor: colors.gold,
    marginVertical: spacing.md,
    borderRadius: 1,
  },
  tagline: {
    fontFamily: fonts.bodyMedium,
    fontSize: 15,
    color: colors.accent,
    letterSpacing: 1.5,
    textTransform: "uppercase",
  },
});
