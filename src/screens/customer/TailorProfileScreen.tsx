import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  Image,
} from "react-native";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../../firebaseConfig";
import { TailorProfile, Review } from "../../types";
import { getReviewsForTailor } from "../../services/reviewService";
import { useAuth } from "../../context/AuthContext";
import ReviewCard from "../../components/ReviewCard";
import StarRating from "../../components/StarRating";

export default function TailorProfileScreen({ route, navigation }: any) {
  const { firebaseUser } = useAuth();
  const { tailorId } = route.params;
  const [tailor, setTailor] = useState<TailorProfile | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const snap = await getDoc(doc(db, "tailorProfiles", tailorId));
        if (snap.exists()) {
          setTailor(snap.data() as TailorProfile);
        }
        const reviewList = await getReviewsForTailor(tailorId);
        setReviews(reviewList);
      } catch (error) {
        console.error("Error fetching tailor profile:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [tailorId]);

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#D97706" />
      </View>
    );
  }

  if (!tailor) {
    return (
      <View style={styles.centered}>
        <Text>Tailor not found.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.profileHeader}>
        {tailor.photoURL ? (
          <Image source={{ uri: tailor.photoURL }} style={styles.photo} />
        ) : (
          <View style={styles.photoPlaceholder}>
            <Text style={styles.photoInitial}>
              {tailor.name.charAt(0).toUpperCase()}
            </Text>
          </View>
        )}
        <Text style={styles.name}>{tailor.name}</Text>
        <View style={styles.ratingRow}>
          <StarRating rating={tailor.avgRating} size={18} />
          <Text style={styles.ratingText}>
            {tailor.avgRating.toFixed(1)} ({tailor.reviewCount} reviews)
          </Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Contact Info</Text>
        <Text style={styles.infoText}>Address: {tailor.address}</Text>
        <Text style={styles.infoText}>Phone: {tailor.phone}</Text>
        <Text style={styles.infoText}>
          Area: {tailor.area}, {tailor.city}
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Services & Pricing</Text>
        {tailor.services.map((service) => (
          <View key={service} style={styles.serviceRow}>
            <Text style={styles.serviceName}>{service}</Text>
            <Text style={styles.servicePrice}>
              ${tailor.pricing[service] ?? "N/A"}
            </Text>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Delivery Timeline</Text>
        <Text style={styles.infoText}>
          Estimated: {tailor.deliveryDays} days
        </Text>
      </View>

      <View style={styles.actionRow}>
        <TouchableOpacity
          style={styles.orderButton}
          onPress={() => {
            if (!firebaseUser) {
              navigation.navigate("LoginRequired", {
                message: "Log in to place an order with this tailor.",
              });
              return;
            }
            navigation.navigate("PlaceOrder", {
              tailorId: tailor.uid,
              tailorName: tailor.name,
              services: tailor.services,
              pricing: tailor.pricing,
            });
          }}
        >
          <Text style={styles.orderButtonText}>Place Order</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.messageButton}
          onPress={() => {
            if (!firebaseUser) {
              navigation.navigate("LoginRequired", {
                message: "Log in to message this tailor.",
              });
              return;
            }
            navigation.navigate("Chat", {
              tailorId: tailor.uid,
              tailorName: tailor.name,
            });
          }}
        >
          <Text style={styles.messageButtonText}>Message</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Reviews ({reviews.length})</Text>
        {reviews.length === 0 ? (
          <Text style={styles.emptyText}>No reviews yet.</Text>
        ) : (
          reviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5" },
  centered: { flex: 1, justifyContent: "center", alignItems: "center" },
  profileHeader: {
    alignItems: "center",
    paddingVertical: 25,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  photo: { width: 100, height: 100, borderRadius: 50, marginBottom: 10 },
  photoPlaceholder: {
    width: 100, height: 100, borderRadius: 50,
    backgroundColor: "#D97706", justifyContent: "center",
    alignItems: "center", marginBottom: 10,
  },
  photoInitial: { fontSize: 40, color: "#fff", fontWeight: "bold" },
  name: { fontSize: 24, fontWeight: "bold", color: "#333" },
  ratingRow: { flexDirection: "row", alignItems: "center", marginTop: 5, gap: 5 },
  ratingText: { fontSize: 14, color: "#666" },
  section: { backgroundColor: "#fff", padding: 15, marginTop: 10 },
  sectionTitle: { fontSize: 18, fontWeight: "bold", color: "#333", marginBottom: 10 },
  infoText: { fontSize: 15, color: "#555", marginBottom: 5 },
  serviceRow: {
    flexDirection: "row", justifyContent: "space-between",
    paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: "#f0f0f0",
  },
  serviceName: { fontSize: 15, color: "#333", textTransform: "capitalize" },
  servicePrice: { fontSize: 15, fontWeight: "600", color: "#D97706" },
  actionRow: { flexDirection: "row", padding: 15, gap: 10, marginTop: 10 },
  orderButton: {
    flex: 1, backgroundColor: "#D97706", borderRadius: 10,
    padding: 15, alignItems: "center",
  },
  orderButtonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
  messageButton: {
    flex: 1, backgroundColor: "#fff", borderRadius: 10,
    padding: 15, alignItems: "center", borderWidth: 2, borderColor: "#D97706",
  },
  messageButtonText: { color: "#D97706", fontSize: 16, fontWeight: "600" },
  emptyText: { fontSize: 14, color: "#999", fontStyle: "italic" },
});
