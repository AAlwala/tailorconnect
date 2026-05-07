import React, { useEffect, useState } from "react";
import {
  View, Text, FlatList, StyleSheet, ActivityIndicator, TouchableOpacity,
} from "react-native";
import { useAuth } from "../../context/AuthContext";
import { getOrdersByTailor } from "../../services/orderService";
import { Order } from "../../types";
import OrderCard from "../../components/OrderCard";

type FilterTab = "pending" | "accepted" | "in_progress" | "completed";

export default function IncomingOrdersScreen({ navigation }: any) {
  const { firebaseUser } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<FilterTab>("pending");

  useEffect(() => {
    const fetchOrders = async () => {
      if (!firebaseUser) return;
      try {
        const result = await getOrdersByTailor(firebaseUser.uid);
        setOrders(result);
      } catch (error) {
        console.error("Error fetching orders:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [firebaseUser]);

  const filteredOrders = orders.filter((o) => o.status === filter);
  const tabs: { key: FilterTab; label: string }[] = [
    { key: "pending", label: "Pending" }, { key: "accepted", label: "Accepted" },
    { key: "in_progress", label: "In Progress" }, { key: "completed", label: "Done" },
  ];

  if (loading) {
    return <View style={styles.centered}><ActivityIndicator size="large" color="#D97706" /></View>;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Orders</Text>
      <View style={styles.tabRow}>
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab.key}
            style={[styles.tab, filter === tab.key && styles.tabActive]}
            onPress={() => setFilter(tab.key)}
          >
            <Text style={[styles.tabText, filter === tab.key && styles.tabTextActive]}>{tab.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
      {filteredOrders.length === 0 ? (
        <View style={styles.centered}><Text style={styles.emptyText}>No {filter} orders.</Text></View>
      ) : (
        <FlatList
          data={filteredOrders} keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <OrderCard order={item} onPress={() => navigation.navigate("TailorOrderDetail", { order: item })} />
          )}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5" },
  centered: { flex: 1, justifyContent: "center", alignItems: "center" },
  header: { fontSize: 24, fontWeight: "bold", color: "#333", padding: 15 },
  tabRow: { flexDirection: "row", paddingHorizontal: 10, marginBottom: 10, gap: 5 },
  tab: {
    flex: 1, padding: 10, borderRadius: 8, backgroundColor: "#fff",
    alignItems: "center", borderWidth: 1, borderColor: "#ddd",
  },
  tabActive: { backgroundColor: "#D97706", borderColor: "#D97706" },
  tabText: { fontSize: 12, fontWeight: "600", color: "#666" },
  tabTextActive: { color: "#fff" },
  emptyText: { fontSize: 16, color: "#999" },
});
