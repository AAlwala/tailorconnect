import React, { useState } from "react";
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity, Alert, ActivityIndicator,
} from "react-native";
import { Order } from "../../types";
import { updateOrderStatus } from "../../services/orderService";

const statusColors: Record<string, string> = {
  pending: "#f39c12", accepted: "#E8A87C", in_progress: "#9b59b6",
  completed: "#D97706", cancelled: "#e74c3c",
};
const statusLabels: Record<string, string> = {
  pending: "Pending", accepted: "Accepted", in_progress: "In Progress",
  completed: "Completed", cancelled: "Cancelled",
};

export default function TailorOrderDetailScreen({ route, navigation }: any) {
  const { order: initialOrder } = route.params as { order: Order };
  const [order, setOrder] = useState(initialOrder);
  const [loading, setLoading] = useState(false);

  const handleStatusUpdate = async (newStatus: Order["status"], label: string) => {
    Alert.alert("Confirm", `Mark this order as "${label}"?`, [
      { text: "Cancel", style: "cancel" },
      {
        text: "Yes", onPress: async () => {
          setLoading(true);
          try {
            await updateOrderStatus(order.id, newStatus);
            setOrder({ ...order, status: newStatus });
            Alert.alert("Updated", `Order marked as ${label}.`);
          } catch (error: any) {
            Alert.alert("Error", error.message);
          } finally {
            setLoading(false);
          }
        },
      },
    ]);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.card}>
        <View style={styles.statusRow}>
          <View style={[styles.statusBadge, { backgroundColor: statusColors[order.status] }]}>
            <Text style={styles.statusText}>{statusLabels[order.status]}</Text>
          </View>
        </View>
        <Text style={styles.label}>Customer</Text>
        <Text style={styles.value}>{order.customerName}</Text>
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

      {loading ? (
        <ActivityIndicator size="large" color="#D97706" style={{ marginTop: 20 }} />
      ) : (
        <View style={styles.actionRow}>
          {order.status === "pending" && (
            <>
              <TouchableOpacity style={styles.acceptButton} onPress={() => handleStatusUpdate("accepted", "Accepted")}>
                <Text style={styles.actionButtonText}>Accept Order</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.declineButton} onPress={() => handleStatusUpdate("cancelled", "Cancelled")}>
                <Text style={styles.declineButtonText}>Decline</Text>
              </TouchableOpacity>
            </>
          )}
          {order.status === "accepted" && (
            <TouchableOpacity style={styles.progressButton} onPress={() => handleStatusUpdate("in_progress", "In Progress")}>
              <Text style={styles.actionButtonText}>Mark In Progress</Text>
            </TouchableOpacity>
          )}
          {order.status === "in_progress" && (
            <TouchableOpacity style={styles.completeButton} onPress={() => handleStatusUpdate("completed", "Completed")}>
              <Text style={styles.actionButtonText}>Mark Completed</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity style={styles.messageButton} onPress={() => navigation.navigate("Chat", { tailorId: order.customerId, tailorName: order.customerName })}>
            <Text style={styles.messageButtonText}>Message Customer</Text>
          </TouchableOpacity>
        </View>
      )}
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
  actionRow: { marginTop: 15, gap: 10, marginBottom: 30 },
  acceptButton: { backgroundColor: "#D97706", borderRadius: 10, padding: 15, alignItems: "center" },
  declineButton: {
    backgroundColor: "#fff", borderRadius: 10, padding: 15, alignItems: "center",
    borderWidth: 2, borderColor: "#e74c3c",
  },
  declineButtonText: { color: "#e74c3c", fontSize: 16, fontWeight: "600" },
  progressButton: { backgroundColor: "#9b59b6", borderRadius: 10, padding: 15, alignItems: "center" },
  completeButton: { backgroundColor: "#D97706", borderRadius: 10, padding: 15, alignItems: "center" },
  actionButtonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
  messageButton: {
    backgroundColor: "#fff", borderRadius: 10, padding: 15, alignItems: "center",
    borderWidth: 2, borderColor: "#D97706",
  },
  messageButtonText: { color: "#D97706", fontSize: 16, fontWeight: "600" },
});
