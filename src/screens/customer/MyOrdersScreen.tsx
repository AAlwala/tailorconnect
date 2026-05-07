import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useAuth } from "../../context/AuthContext";
import { getOrdersByCustomer } from "../../services/orderService";
import { Order } from "../../types";
import OrderCard from "../../components/OrderCard";

export default function MyOrdersScreen({ navigation }: any) {
  const { firebaseUser } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"active" | "completed">("active");

  useEffect(() => {
    const fetchOrders = async () => {
      if (!firebaseUser) return;
      try {
        const result = await getOrdersByCustomer(firebaseUser.uid);
        setOrders(result);
      } catch (error) {
        console.error("Error fetching orders:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [firebaseUser]);

  const filteredOrders = orders.filter((order) => {
    if (filter === "active") {
      return ["pending", "accepted", "in_progress"].includes(order.status);
    }
    return ["completed", "cancelled"].includes(order.status);
  });

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#D97706" />
        <Text style={styles.loadingText}>Loading your orders...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>My Orders</Text>

      <View style={styles.tabRow}>
        <TouchableOpacity
          style={[styles.tab, filter === "active" && styles.tabActive]}
          onPress={() => setFilter("active")}
        >
          <Ionicons
            name="time-outline"
            size={18}
            color={filter === "active" ? "#fff" : "#666"}
          />
          <Text style={[styles.tabText, filter === "active" && styles.tabTextActive]}>
            Active
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, filter === "completed" && styles.tabActive]}
          onPress={() => setFilter("completed")}
        >
          <Ionicons
            name="checkmark-circle-outline"
            size={18}
            color={filter === "completed" ? "#fff" : "#666"}
          />
          <Text style={[styles.tabText, filter === "completed" && styles.tabTextActive]}>
            Completed
          </Text>
        </TouchableOpacity>
      </View>

      {filteredOrders.length === 0 ? (
        <View style={styles.emptyContainer}>
          <View style={styles.emptyIconCircle}>
            <Ionicons
              name={filter === "active" ? "receipt-outline" : "checkmark-done-outline"}
              size={50}
              color="#ccc"
            />
          </View>
          <Text style={styles.emptyTitle}>
            {filter === "active" ? "No active orders" : "No completed orders"}
          </Text>
          <Text style={styles.emptyText}>
            {filter === "active"
              ? "When you place an order with a tailor, it will show up here."
              : "Your completed orders will appear here."}
          </Text>
        </View>
      ) : (
        <FlatList
          data={filteredOrders}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <OrderCard
              order={item}
              onPress={() => navigation.navigate("OrderDetail", { order: item })}
            />
          )}
          contentContainerStyle={{ paddingBottom: 20, paddingHorizontal: 15 }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFF8E7" },
  centered: { flex: 1, justifyContent: "center", alignItems: "center" },
  loadingText: { fontSize: 15, color: "#999", marginTop: 10 },
  header: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#333",
    padding: 20,
    paddingBottom: 10,
  },
  tabRow: {
    flexDirection: "row",
    paddingHorizontal: 20,
    marginBottom: 15,
    gap: 10,
  },
  tab: {
    flex: 1,
    flexDirection: "row",
    padding: 14,
    borderRadius: 15,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  tabActive: {
    backgroundColor: "#D97706",
  },
  tabText: { fontSize: 15, fontWeight: "600", color: "#666" },
  tabTextActive: { color: "#fff" },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 40,
  },
  emptyIconCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#f0f0f0",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 15,
    color: "#999",
    textAlign: "center",
    lineHeight: 22,
  },
});
