// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut, type Unsubscribe, type User } from "firebase/auth";
import { collection, doc, setDoc, deleteDoc, getDoc, getDocs, onSnapshot, getFirestore, runTransaction } from "firebase/firestore";
import { useEffect, useState } from 'react'
import type { Product } from "./types";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA9g59DKO2leZsPG7zD32hqSgtvgVESc7s",
  authDomain: "puntostock-71c7b.firebaseapp.com",
  projectId: "puntostock-71c7b",
  storageBucket: "puntostock-71c7b.firebasestorage.app",
  messagingSenderId: "166580029683",
  appId: "1:166580029683:web:f5b06dea391edc3e474f86",
  measurementId: "G-K2N5REM02Q"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app)

// Iniciar sesión con email y contraseña
export async function loginWithEmail(email: string, password: string) {
  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  return userCredential.user;
}
// cerrar sesion
export async function logout() {
  await signOut(auth);
}
// verificar login
export function useAuth() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser)
      setLoading(false)
    })

    return unsubscribe
  }, [])

  return { user, loading }
}

export function getUserProductsCollection(uid?: string) {
  const userId = uid ?? auth.currentUser?.uid;
  if (!userId) {
    throw new Error("No hay un usuario autenticado.");
  }
  return collection(db, "users", userId, "products");
}

function getUserProductDocRef(code: string, uid?: string) {
  const productsCol = getUserProductsCollection(uid);
  const safeCode = encodeURIComponent(code.trim());
  return doc(productsCol, safeCode);
}

export async function addUserProduct(product: Product, uid?: string) {
  const ref = getUserProductDocRef(product.code, uid);
  await setDoc(ref, {
    ...product,
    updatedAt: new Date().toISOString(),
  });
}

export async function adjustUserProductStock(
  uid: string,
  code: string,
  delta: number, // positivo para sumar, negativo para quitar/vender
  options?: { allowNegative?: boolean }
) {
  const safeCode = encodeURIComponent(code.trim());
  const ref = doc(db, "users", uid, "products", safeCode);

  await runTransaction(db, async (tx) => {
    const snap = await tx.get(ref);
    if (!snap.exists()) throw new Error("Producto no encontrado");

    const currentStock = Number(snap.data().stock ?? 0);
    const nextStock = currentStock + delta;

    if (!options?.allowNegative && nextStock < 0) {
      throw new Error("Stock insuficiente");
    }

    tx.update(ref, {
      stock: nextStock,
      updatedAt: new Date().toISOString(),
    });
  });
}

export async function deleteUserProduct(code: string, uid?: string) {
  const ref = getUserProductDocRef(code, uid);
  await deleteDoc(ref);
}

export async function getUserProductByCode(
  code: string,
  uid?: string
): Promise<Product | null> {
  const ref = getUserProductDocRef(code, uid);
  const snap = await getDoc(ref);
  return snap.exists() ? (snap.data() as Product) : null;
}

export async function getUserProducts(uid?: string): Promise<Product[]> {
  const colRef = getUserProductsCollection(uid);
  const snap = await getDocs(colRef);
  return snap.docs.map((d) => d.data() as Product);
}

// Opcional: escucha en tiempo real para sincronizar listOfProducts
export function subscribeUserProducts(
  uid: string,
  onChange: (products: Product[]) => void,
  onError?: (error: Error) => void
): Unsubscribe {
  const colRef = getUserProductsCollection(uid);
  return onSnapshot(
    colRef,
    (snap) => {
      const items = snap.docs.map((d) => d.data() as Product);
      onChange(items);
    },
    (err) => onError?.(err)
  );
}