import React, { useState } from "react";
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator,
} from "react-native";
import { useAuth } from "../../context/AuthContext";
import { createReview } from "../../services/reviewService";
import StarRating from "../../components/StarRating";

export default function ReviewScreen({ route, navigation }: any) {
  const { orderId, tailorId, tailorName } = route.params;
  const { firebaseUser, userProfile } = useAuth();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!comment.trim()) {
      Alert.alert("Error", "Please write a review.");
      return;
    }
    setLoading(true);
    try {
      await createReview({
        orderId, customerId: firebaseUser!.uid, tailorId,
        customerName: userProfile!.displayName, rating, comment: comment.trim(),
      });
      Alert.alert("Thank You!", "Your review has been submitted.", [
        { text: "OK", onPress: () => navigation.goBack() },
      ]);
    } catch (error: any) {
      Alert.alert("Error", error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Review {tailorName}</Text>
      <Text style={styles.label}>Your Rating</Text>
      <StarRating rating={rating} size={36} interactive onRate={setRating} />
      <Text style={styles.label}>Your Review</Text>
      <TextInput
        style={styles.textArea} placeholder="Share your experience..."
        value={comment} onChangeText={setComment} multiline numberOfLines={5} textAlignVertical="top"
      />
      <TouchableOpacity style={styles.button} onPress={handleSubmit} disabled={loading}>
        {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Submit Review</Text>}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5", padding: 20 },
  title: { fontSize: 24, fontWeight: "bold", color: "#333", marginBottom: 25 },
  label: { fontSize: 16, fontWeight: "600", color: "#333", marginBottom: 10, marginTop: 20 },
  textArea: {
    backgroundColor: "#fff", borderRadius: 10, padding: 15,
    fontSize: 15, borderWidth: 1, borderColor: "#ddd", minHeight: 120,
  },
  button: { backgroundColor: "#D97706", borderRadius: 10, padding: 15, alignItems: "center", marginTop: 25 },
  buttonText: { color: "#fff", fontSize: 18, fontWeight: "600" },
});
