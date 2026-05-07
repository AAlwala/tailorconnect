import {
  doc,
  updateDoc,
  collection,
  query,
  where,
  getDocs,
  Timestamp,
} from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { db, storage } from "../../firebaseConfig";
import { TailorProfile } from "../types";
import { HYDERABAD_CITY } from "../utils/hyderabad";

export async function searchTailorsByCity(
  city: string
): Promise<TailorProfile[]> {
  const q = query(
    collection(db, "tailorProfiles"),
    where("city", "==", city.toLowerCase())
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => d.data() as TailorProfile);
}

export async function searchHyderabadTailors(
  area?: string
): Promise<TailorProfile[]> {
  const q = query(
    collection(db, "tailorProfiles"),
    where("city", "==", HYDERABAD_CITY)
  );
  const snapshot = await getDocs(q);
  const results = snapshot.docs.map((d) => d.data() as TailorProfile);
  if (!area) return results;
  const needle = area.toLowerCase();
  return results.filter((t) => t.area?.toLowerCase() === needle);
}

export async function updateTailorProfile(
  uid: string,
  data: Partial<TailorProfile>
) {
  await updateDoc(doc(db, "tailorProfiles", uid), {
    ...data,
    updatedAt: Timestamp.now(),
  });
}

export async function uploadProfilePhoto(
  uid: string,
  imageUri: string
): Promise<string> {
  const response = await fetch(imageUri);
  const blob = await response.blob();
  const storageRef = ref(storage, `profilePhotos/${uid}`);
  await uploadBytes(storageRef, blob);
  const downloadURL = await getDownloadURL(storageRef);
  await updateDoc(doc(db, "tailorProfiles", uid), { photoURL: downloadURL });
  return downloadURL;
}
