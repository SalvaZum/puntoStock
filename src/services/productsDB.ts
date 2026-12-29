import type { Unsubscribe } from "firebase/auth";
import { collection, doc, setDoc, runTransaction, deleteDoc, getDoc, getDocs, onSnapshot } from "firebase/firestore";
import type { Product } from "../types";
import { auth, db } from "./firebase";

import { toast } from "sonner";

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
  toast.success('Producto agregado con exito!')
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
  toast.success('Producto actualizado con exito!')
}

export async function deleteUserProduct(code: string, uid?: string) {
  const ref = getUserProductDocRef(code, uid);
  await deleteDoc(ref);
  toast.success('Producto eliminado con exito!')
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
