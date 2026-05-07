import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { doc, setDoc, getDoc, Timestamp } from "firebase/firestore";
import { auth, db } from "../../firebaseConfig";
import { User, TailorProfile } from "../types";
import { HYDERABAD_CITY } from "../utils/hyderabad";

export async function signUp(
  email: string,
  password: string,
  displayName: string,
  role: "customer" | "tailor"
): Promise<User> {
  const credential = await createUserWithEmailAndPassword(auth, email, password);
  const uid = credential.user.uid;

  const userData: User = {
    uid,
    email,
    displayName,
    role,
    createdAt: Timestamp.now(),
  };

  await setDoc(doc(db, "users", uid), userData);

  if (role === "tailor") {
    const tailorProfile: TailorProfile = {
      uid,
      name: displayName,
      address: "",
      phone: "",
      city: HYDERABAD_CITY,
      area: "",
      services: [],
      pricing: {},
      deliveryDays: 0,
      avgRating: 0,
      reviewCount: 0,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    };
    await setDoc(doc(db, "tailorProfiles", uid), tailorProfile);
  }

  return userData;
}

export async function login(email: string, password: string) {
  return signInWithEmailAndPassword(auth, email, password);
}

export async function logout() {
  return signOut(auth);
}

export async function getUserProfile(uid: string): Promise<User | null> {
  const snap = await getDoc(doc(db, "users", uid));
  return snap.exists() ? (snap.data() as User) : null;
}
