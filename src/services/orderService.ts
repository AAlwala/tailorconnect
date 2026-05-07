import {
  collection,
  addDoc,
  query,
  where,
  getDocs,
  doc,
  updateDoc,
  orderBy,
  Timestamp,
} from "firebase/firestore";
import { db } from "../../firebaseConfig";
import { Order } from "../types";

interface CreateOrderData {
  customerId: string;
  tailorId: string;
  customerName: string;
  tailorName: string;
  service: string;
  description: string;
  price: number;
}

export async function createOrder(data: CreateOrderData): Promise<string> {
  const docRef = await addDoc(collection(db, "orders"), {
    ...data,
    status: "pending",
    createdAt: Timestamp.now(),
    updatedAt: Timestamp.now(),
  });
  return docRef.id;
}

export async function getOrdersByCustomer(
  customerId: string
): Promise<Order[]> {
  const q = query(
    collection(db, "orders"),
    where("customerId", "==", customerId),
    orderBy("createdAt", "desc")
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as Order));
}

export async function getOrdersByTailor(tailorId: string): Promise<Order[]> {
  const q = query(
    collection(db, "orders"),
    where("tailorId", "==", tailorId),
    orderBy("createdAt", "desc")
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as Order));
}

export async function updateOrderStatus(
  orderId: string,
  status: Order["status"]
) {
  await updateDoc(doc(db, "orders", orderId), {
    status,
    updatedAt: Timestamp.now(),
  });
}
