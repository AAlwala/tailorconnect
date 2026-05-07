import { Timestamp } from "firebase/firestore";

export interface User {
  uid: string;
  email: string;
  displayName: string;
  role: "customer" | "tailor";
  createdAt: Timestamp;
}

export interface TailorProfile {
  uid: string;
  name: string;
  address: string;
  phone: string;
  city: string;
  area: string;
  services: string[];
  pricing: { [serviceName: string]: number };
  deliveryDays: number;
  photoURL?: string;
  avgRating: number;
  reviewCount: number;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface Order {
  id: string;
  customerId: string;
  tailorId: string;
  customerName: string;
  tailorName: string;
  service: string;
  description: string;
  price: number;
  status: "pending" | "accepted" | "in_progress" | "completed" | "cancelled";
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface Review {
  id: string;
  orderId: string;
  customerId: string;
  tailorId: string;
  customerName: string;
  rating: number;
  comment: string;
  createdAt: Timestamp;
}

export interface Chat {
  id: string;
  customerId: string;
  tailorId: string;
  customerName: string;
  tailorName: string;
  lastMessage: string;
  lastMessageAt: Timestamp;
  participants: string[];
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  createdAt: Timestamp;
}
