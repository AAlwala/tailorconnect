import React, { useEffect, useState } from "react";
import {
  View, Text, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useAuth } from "../../context/AuthContext";
import { subscribeToChatList } from "../../services/chatService";
import { Chat } from "../../types";

export default function ChatListScreen({ navigation }: any) {
  const { firebaseUser, userProfile } = useAuth();
  const [chats, setChats] = useState<Chat[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!firebaseUser) return;
    const unsubscribe = subscribeToChatList(firebaseUser.uid, (chatList) => {
      setChats(chatList);
      setLoading(false);
    });
    return unsubscribe;
  }, [firebaseUser]);

  const isCustomer = userProfile?.role === "customer";

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#D97706" />
        <Text style={styles.loadingText}>Loading messages...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Messages</Text>
      {chats.length === 0 ? (
        <View style={styles.emptyContainer}>
          <View style={styles.emptyIconCircle}>
            <Ionicons name="chatbubbles-outline" size={50} color="#ccc" />
          </View>
          <Text style={styles.emptyTitle}>No messages yet</Text>
          <Text style={styles.emptyText}>
            When you message a tailor, your conversations will appear here.
          </Text>
        </View>
      ) : (
        <FlatList
          data={chats}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => {
            const otherName = isCustomer ? item.tailorName : item.customerName;
            return (
              <TouchableOpacity
                style={styles.chatItem}
                onPress={() => navigation.navigate("Chat", {
                  tailorId: isCustomer ? item.tailorId : item.customerId,
                  tailorName: otherName, chatId: item.id,
                })}
              >
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>{otherName.charAt(0).toUpperCase()}</Text>
                </View>
                <View style={styles.chatInfo}>
                  <Text style={styles.chatName}>{otherName}</Text>
                  <Text style={styles.lastMessage} numberOfLines={1}>
                    {item.lastMessage || "Start a conversation..."}
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#ccc" />
              </TouchableOpacity>
            );
          }}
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
    paddingBottom: 15,
  },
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
  chatItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 15,
    marginHorizontal: 15,
    marginBottom: 8,
    borderRadius: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#D97706",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  avatarText: { color: "#fff", fontSize: 20, fontWeight: "bold" },
  chatInfo: { flex: 1 },
  chatName: { fontSize: 16, fontWeight: "600", color: "#333" },
  lastMessage: { fontSize: 14, color: "#999", marginTop: 3 },
});
