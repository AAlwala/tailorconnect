import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Review } from "../types";
import StarRating from "./StarRating";

interface ReviewCardProps {
  review: Review;
}

export default function ReviewCard({ review }: ReviewCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <Text style={styles.name}>{review.customerName}</Text>
        <StarRating rating={review.rating} size={14} />
      </View>
      <Text style={styles.comment}>{review.comment}</Text>
      <Text style={styles.date}>
        {review.createdAt?.toDate?.()
          ? review.createdAt.toDate().toLocaleDateString()
          : ""}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#f9f9f9",
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  name: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
  },
  comment: {
    fontSize: 14,
    color: "#555",
    marginTop: 6,
    lineHeight: 20,
  },
  date: {
    fontSize: 12,
    color: "#bbb",
    marginTop: 6,
  },
});
