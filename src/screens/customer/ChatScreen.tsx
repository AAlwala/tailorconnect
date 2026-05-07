import React, { useEffect, useState, useCallback } from "react";
import { View, StyleSheet, ActivityIndicator } from "react-native";
import { GiftedChat, IMessage } from "react-native-gifted-chat";
import { useAuth } from "../../context/AuthContext";
import {
  getOrCreateChat, sendMessage, subscribeToMessages,
} from "../../services/chatService";

export default function ChatScreen({ route }: any) {
  const { tailorId, tailorName } = route.params;
  const { firebaseUser, userProfile } = useAuth();
  const [messages, setMessages] = useState<IMessage[]>([]);
  const [chatId, setChatId] = useState<string | null>(route.params.chatId || null);
  const [loading, setLoading] = useState(true);

  const isCustomer = userProfile?.role === "customer";

  useEffect(() => {
    if (!firebaseUser || !userProfile) return;
    const init = async () => {
      const customerId = isCustomer ? firebaseUser.uid : tailorId;
      const tId = isCustomer ? tailorId : firebaseUser.uid;
      const cId = await getOrCreateChat(
        customerId, tId,
        isCustomer ? userProfile.displayName : tailorName,
        isCustomer ? tailorName : userProfile.displayName
      );
      setChatId(cId);
      setLoading(false);
    };
    init();
  }, [firebaseUser, userProfile]);

  useEffect(() => {
    if (!chatId || !firebaseUser) return;
    const unsubscribe = subscribeToMessages(chatId, (msgs) => {
      const formatted: IMessage[] = msgs.map((m) => ({
        _id: m.id, text: m.text,
        createdAt: m.createdAt?.toDate?.() || new Date(),
        user: { _id: m.senderId, name: m.senderId === firebaseUser.uid ? "You" : tailorName },
      }));
      setMessages(formatted);
    });
    return unsubscribe;
  }, [chatId, firebaseUser]);

  const onSend = useCallback(async (newMessages: IMessage[] = []) => {
    if (!chatId || !firebaseUser) return;
    await sendMessage(chatId, firebaseUser.uid, newMessages[0].text);
  }, [chatId, firebaseUser]);

  if (loading) {
    return <View style={styles.centered}><ActivityIndicator size="large" color="#D97706" /></View>;
  }

  return (
    <View style={styles.container}>
      <GiftedChat
        messages={messages} onSend={onSend}
        user={{ _id: firebaseUser!.uid }}
        isSendButtonAlwaysVisible
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  centered: { flex: 1, justifyContent: "center", alignItems: "center" },
});
