import React from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { Order } from "../../types";

const statusColors: Record<string, string> = {
  pending: "#f39c12", accepted: "#E8A87C", in_progress: "#9b59b6",
  completed: "#D97706", cancelled: "#e74c3c",
};
const statusLabels: Record<string, string> = {
  pending: "Pending", accepted: "Accepted", in_progress: "In Progress",
  completed: "Completed", cancelled: "Cancelled",
};

export default function OrderDetailScreen({ route, navigation }: any) {
  const { order } = route.params as { order: Order };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.card}>
        <View style={styles.statusRow}>
          <View style={[styles.statusBadge, { backgroundColor: statusColors[order.status] }]}>
            <Text style={styles.statusText}>{statusLabels[order.status]}</Text>
          </View>
        </View>
        <Text style={styles.label}>Tailor</Text>
        <Text style={styles.value}>{order.tailorName}</Text>
        <Text style={styles.label}>Service</Text>
        <Text style={styles.value}>{order.service}</Text>
        <Text style={styles.label}>Description</Text>
        <Text style={styles.value}>{order.description}</Text>
        <Text style={styles.label}>Price</Text>
        <Text style={styles.priceValue}>₹{order.price}</Text>
        <Text style={styles.label}>Order Date</Text>
        <Text style={styles.value}>
          {order.createdAt?.toDate?.() ? order.createdAt.toDate().toLocaleDateString() : "N/A"}
        </Text>
      </View>

      <View style={styles.actionRow}>
        <TouchableOpacity
          style={styles.messageButton}
          onPress={() => navigation.navigate("Chat", { tailorId: order.tailorId, tailorName: order.tailorName })}
        >
          <Text style={styles.messageButtonText}>Message Tailor</Text>
        </TouchableOpacity>
        {order.status === "completed" && (
          <TouchableOpacity
            style={styles.reviewButton}
            onPress={() => navigation.navigate("Review", { orderId: order.id, tailorId: order.tailorId, tailorName: order.tailorName })}
          >
            <Text style={styles.reviewButtonText}>Leave Review</Text>
          </TouchableOpacity>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5", padding: 15 },
  card: { backgroundColor: "#fff", borderRadius: 12, padding: 20 },
  statusRow: { alignItems: "flex-start", marginBottom: 15 },
  statusBadge: { paddingHorizontal: 14, paddingVertical: 6, borderRadius: 15 },
  statusText: { color: "#fff", fontSize: 14, fontWeight: "600" },
  label: { fontSize: 13, color: "#999", marginTop: 12, textTransform: "uppercase", fontWeight: "600" },
  value: { fontSize: 16, color: "#333", marginTop: 3 },
  priceValue: { fontSize: 22, fontWeight: "bold", color: "#D97706", marginTop: 3 },
  actionRow: { marginTop: 15, gap: 10 },
  messageButton: {
    backgroundColor: "#fff", borderRadius: 10, padding: 15,
    alignItems: "center", borderWidth: 2, borderColor: "#D97706",
  },
  messageButtonText: { color: "#D97706", fontSize: 16, fontWeight: "600" },
  reviewButton: { backgroundColor: "#D97706", borderRadius: 10, padding: 15, alignItems: "center" },
  reviewButtonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
});
