import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Order } from "../types";

const statusConfig: Record<string, { color: string; bg: string; icon: string; label: string }> = {
  pending: { color: "#f39c12", bg: "#fef3cd", icon: "time-outline", label: "Pending" },
  accepted: { color: "#E8A87C", bg: "#D4EDE8", icon: "checkmark-outline", label: "Accepted" },
  in_progress: { color: "#9b59b6", bg: "#ebdef0", icon: "hammer-outline", label: "In Progress" },
  completed: { color: "#D97706", bg: "#d5f5e3", icon: "checkmark-done-outline", label: "Completed" },
  cancelled: { color: "#e74c3c", bg: "#fadbd8", icon: "close-outline", label: "Cancelled" },
};

interface OrderCardProps {
  order: Order;
  onPress: () => void;
}

export default function OrderCard({ order, onPress }: OrderCardProps) {
  const config = statusConfig[order.status] || statusConfig.pending;

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.topRow}>
        <View style={styles.serviceRow}>
          <Ionicons name="cut-outline" size={18} color="#D97706" />
          <Text style={styles.service}>{order.service}</Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: config.bg }]}>
          <Ionicons name={config.icon as any} size={14} color={config.color} />
          <Text style={[styles.statusText, { color: config.color }]}>{config.label}</Text>
        </View>
      </View>

      <View style={styles.infoRow}>
        <Ionicons name="person-outline" size={16} color="#888" />
        <Text style={styles.name}>{order.tailorName || order.customerName}</Text>
      </View>

      <View style={styles.bottomRow}>
        <Text style={styles.price}>₹{order.price}</Text>
        <View style={styles.dateRow}>
          <Ionicons name="calendar-outline" size={14} color="#bbb" />
          <Text style={styles.date}>
            {order.createdAt?.toDate?.()
              ? order.createdAt.toDate().toLocaleDateString()
              : ""}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  serviceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  service: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#333",
    textTransform: "capitalize",
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
    gap: 4,
  },
  statusText: {
    fontSize: 12,
    fontWeight: "700",
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 10,
  },
  name: {
    fontSize: 14,
    color: "#888",
  },
  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#f5f5f5",
    paddingTop: 10,
  },
  price: {
    fontSize: 18,
    fontWeight: "700",
    color: "#D97706",
  },
  dateRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  date: {
    fontSize: 13,
    color: "#bbb",
  },
});
