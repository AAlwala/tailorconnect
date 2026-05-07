import React from "react";
import { View, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface StarRatingProps {
  rating: number;
  size?: number;
  interactive?: boolean;
  onRate?: (rating: number) => void;
}

export default function StarRating({
  rating,
  size = 20,
  interactive = false,
  onRate,
}: StarRatingProps) {
  const stars = [1, 2, 3, 4, 5];

  return (
    <View style={styles.container}>
      {stars.map((star) => {
        const filled = star <= Math.round(rating);
        const icon = filled ? "star" : "star-outline";
        const color = filled ? "#f1c40f" : "#ccc";

        if (interactive && onRate) {
          return (
            <TouchableOpacity key={star} onPress={() => onRate(star)}>
              <Ionicons name={icon} size={size} color={color} />
            </TouchableOpacity>
          );
        }

        return <Ionicons key={star} name={icon} size={size} color={color} />;
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: 2,
  },
});
