import {
  doc,
  setDoc,
  getDoc,
  collection,
  addDoc,
  query,
  where,
  orderBy,
  onSnapshot,
  updateDoc,
  Timestamp,
} from "firebase/firestore";
import { db } from "../../firebaseConfig";
import { Chat, Message } from "../types";

export async function getOrCreateChat(
  customerId: string,
  tailorId: string,
  customerName: string,
  tailorName: string
): Promise<string> {
  const chatId = `${customerId}_${tailorId}`;
  const chatRef = doc(db, "chats", chatId);
  const chatSnap = await getDoc(chatRef);

  if (!chatSnap.exists()) {
    const chatData: Chat = {
      id: chatId,
      customerId,
      tailorId,
      customerName,
      tailorName,
      lastMessage: "",
      lastMessageAt: Timestamp.now(),
      participants: [customerId, tailorId],
    };
    await setDoc(chatRef, chatData);
  }

  return chatId;
}

export async function sendMessage(
  chatId: string,
  senderId: string,
  text: string
): Promise<void> {
  await addDoc(collection(db, "chats", chatId, "messages"), {
    senderId,
    text,
    createdAt: Timestamp.now(),
  });

  await updateDoc(doc(db, "chats", chatId), {
    lastMessage: text,
    lastMessageAt: Timestamp.now(),
  });
}

export function subscribeToMessages(
  chatId: string,
  callback: (messages: Message[]) => void
): () => void {
  const q = query(
    collection(db, "chats", chatId, "messages"),
    orderBy("createdAt", "desc")
  );

  return onSnapshot(q, (snapshot) => {
    const messages = snapshot.docs.map(
      (d) => ({ id: d.id, ...d.data() } as Message)
    );
    callback(messages);
  });
}

export function subscribeToChatList(
  uid: string,
  callback: (chats: Chat[]) => void
): () => void {
  const q = query(
    collection(db, "chats"),
    where("participants", "array-contains", uid),
    orderBy("lastMessageAt", "desc")
  );

  return onSnapshot(q, (snapshot) => {
    const chats = snapshot.docs.map((d) => d.data() as Chat);
    callback(chats);
  });
}
