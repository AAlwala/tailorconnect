import React, { useEffect, useState } from "react";
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity, ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../../firebaseConfig";
import { useAuth } from "../../context/AuthContext";
import { logout } from "../../services/authService";
import { TailorProfile } from "../../types";
import StarRating from "../../components/StarRating";

export default function TailorDashboardScreen({ navigation }: any) {
  const { firebaseUser, userProfile } = useAuth();
  const [profile, setProfile] = useState<TailorProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      if (!firebaseUser) return;
      try {
        const snap = await getDoc(doc(db, "tailorProfiles", firebaseUser.uid));
        if (snap.exists()) setProfile(snap.data() as TailorProfile);
      } catch (error) {
        console.error("Error fetching profile:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [firebaseUser]);

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#D97706" />
        <Text style={styles.loadingText}>Loading your profile...</Text>
      </View>
    );
  }

  const needsSetup = !profile?.area || !profile?.phone || (profile?.services?.length ?? 0) === 0;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>
            Hello, {userProfile?.displayName?.split(" ")[0] || "there"}!
          </Text>
          <Text style={styles.subtitle}>Manage your tailor profile</Text>
        </View>
        <TouchableOpacity style={styles.logoutButton} onPress={logout}>
          <Ionicons name="log-out-outline" size={24} color="#e74c3c" />
        </TouchableOpacity>
      </View>

      {needsSetup ? (
        <View style={styles.setupCard}>
          <View style={styles.setupIconCircle}>
            <Ionicons name="alert-circle" size={50} color="#f39c12" />
          </View>
          <Text style={styles.setupTitle}>Complete Your Profile</Text>
          <Text style={styles.setupText}>
            Add your services, pricing, and location so customers can find and hire you!
          </Text>
          <TouchableOpacity
            style={styles.setupButton}
            onPress={() => navigation.navigate("EditProfile", { profile })}
          >
            <Ionicons name="create-outline" size={22} color="#fff" />
            <Text style={styles.setupButtonText}>Set Up My Profile</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <View style={styles.profileCard}>
            <View style={styles.profileHeader}>
              <View style={styles.profileAvatar}>
                <Text style={styles.avatarText}>
                  {profile?.name?.charAt(0).toUpperCase()}
                </Text>
              </View>
              <View style={styles.profileInfo}>
                <Text style={styles.profileName}>{profile?.name}</Text>
                <View style={styles.ratingRow}>
                  <StarRating rating={profile?.avgRating || 0} size={16} />
                  <Text style={styles.ratingText}>
                    {profile?.avgRating.toFixed(1)} ({profile?.reviewCount} reviews)
                  </Text>
                </View>
                <View style={styles.locationRow}>
                  <Ionicons name="location-outline" size={16} color="#888" />
                  <Text style={styles.locationText}>{profile?.area}, {profile?.city}</Text>
                </View>
              </View>
            </View>

            <View style={styles.contactRow}>
              <Ionicons name="call-outline" size={18} color="#D97706" />
              <Text style={styles.contactText}>{profile?.phone}</Text>
            </View>
            <View style={styles.contactRow}>
              <Ionicons name="home-outline" size={18} color="#D97706" />
              <Text style={styles.contactText}>{profile?.address}</Text>
            </View>
          </View>

          <View style={styles.servicesCard}>
            <Text style={styles.sectionTitle}>My Services</Text>
            {profile?.services.map((s) => (
              <View key={s} style={styles.serviceRow}>
                <View style={styles.serviceLeft}>
                  <Ionicons name="cut-outline" size={18} color="#D97706" />
                  <Text style={styles.serviceName}>{s}</Text>
                </View>
                <Text style={styles.servicePrice}>₹{profile.pricing[s] ?? "N/A"}</Text>
              </View>
            ))}
            <View style={styles.deliveryRow}>
              <Ionicons name="time-outline" size={18} color="#f39c12" />
              <Text style={styles.deliveryText}>
                Delivery: {profile?.deliveryDays} days
              </Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.editButton}
            onPress={() => navigation.navigate("EditProfile", { profile })}
          >
            <Ionicons name="create-outline" size={22} color="#fff" />
            <Text style={styles.editButtonText}>Edit My Profile</Text>
          </TouchableOpacity>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFF8E7" },
  content: { padding: 20, paddingBottom: 40 },
  centered: { flex: 1, justifyContent: "center", alignItems: "center" },
  loadingText: { fontSize: 15, color: "#999", marginTop: 10 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  greeting: { fontSize: 26, fontWeight: "bold", color: "#333" },
  subtitle: { fontSize: 15, color: "#888", marginTop: 2 },
  logoutButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  setupCard: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 25,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
  },
  setupIconCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#fef3cd",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
  },
  setupTitle: { fontSize: 22, fontWeight: "bold", color: "#333", marginBottom: 8 },
  setupText: { fontSize: 15, color: "#888", textAlign: "center", lineHeight: 22, marginBottom: 20 },
  setupButton: {
    flexDirection: "row",
    backgroundColor: "#D97706",
    borderRadius: 15,
    height: 55,
    paddingHorizontal: 30,
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },
  setupButtonText: { color: "#fff", fontSize: 18, fontWeight: "700" },
  profileCard: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
  },
  profileHeader: { flexDirection: "row", marginBottom: 15 },
  profileAvatar: {
    width: 65,
    height: 65,
    borderRadius: 33,
    backgroundColor: "#D97706",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },
  avatarText: { color: "#fff", fontSize: 26, fontWeight: "bold" },
  profileInfo: { flex: 1, justifyContent: "center" },
  profileName: { fontSize: 20, fontWeight: "bold", color: "#333" },
  ratingRow: { flexDirection: "row", alignItems: "center", marginTop: 4, gap: 5 },
  ratingText: { fontSize: 13, color: "#888" },
  locationRow: { flexDirection: "row", alignItems: "center", marginTop: 4, gap: 4 },
  locationText: { fontSize: 14, color: "#888", textTransform: "capitalize" },
  contactRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: "#f5f5f5",
  },
  contactText: { fontSize: 15, color: "#555" },
  servicesCard: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
  },
  sectionTitle: { fontSize: 18, fontWeight: "bold", color: "#333", marginBottom: 12 },
  serviceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#f5f5f5",
  },
  serviceLeft: { flexDirection: "row", alignItems: "center", gap: 8 },
  serviceName: { fontSize: 16, color: "#333", textTransform: "capitalize" },
  servicePrice: { fontSize: 16, fontWeight: "700", color: "#D97706" },
  deliveryRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 12,
  },
  deliveryText: { fontSize: 15, color: "#888" },
  editButton: {
    flexDirection: "row",
    backgroundColor: "#D97706",
    borderRadius: 15,
    height: 55,
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    shadowColor: "#D97706",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  editButtonText: { color: "#fff", fontSize: 18, fontWeight: "700" },
});
