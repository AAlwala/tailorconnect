import {
  collection,
  addDoc,
  query,
  where,
  getDocs,
  doc,
  getDoc,
  updateDoc,
  orderBy,
  Timestamp,
} from "firebase/firestore";
import { db } from "../../firebaseConfig";
import { Review, TailorProfile } from "../types";

interface CreateReviewData {
  orderId: string;
  customerId: string;
  tailorId: string;
  customerName: string;
  rating: number;
  comment: string;
}

export async function createReview(data: CreateReviewData): Promise<void> {
  await addDoc(collection(db, "reviews"), {
    ...data,
    createdAt: Timestamp.now(),
  });

  // Update tailor's denormalized rating
  const tailorRef = doc(db, "tailorProfiles", data.tailorId);
  const tailorSnap = await getDoc(tailorRef);
  if (tailorSnap.exists()) {
    const tailor = tailorSnap.data() as TailorProfile;
    const newCount = tailor.reviewCount + 1;
    const newAvg =
      (tailor.avgRating * tailor.reviewCount + data.rating) / newCount;
    await updateDoc(tailorRef, {
      avgRating: Math.round(newAvg * 10) / 10,
      reviewCount: newCount,
    });
  }
}

export async function getReviewsForTailor(
  tailorId: string
): Promise<Review[]> {
  const q = query(
    collection(db, "reviews"),
    where("tailorId", "==", tailorId),
    orderBy("createdAt", "desc")
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as Review));
}
