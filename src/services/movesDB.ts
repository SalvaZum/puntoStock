import {
  collection,
  addDoc,
  getDocs,
  orderBy,
  query,
} from "firebase/firestore";
import type { Move } from "../types";
import { auth, db } from "./firebase";

export function getUserMovesCollection(uid?: string) {
  const userId = uid ?? auth.currentUser?.uid;
  if (!userId) {
    throw new Error("No hay un usuario autenticado.");
  }
  return collection(db, "users", userId, "moves");
}

// Agregar un movimiento (ID automático para permitir múltiples movimientos del mismo producto)
export async function addUserMove(move: Move, uid?: string) {
  const colRef = getUserMovesCollection(uid);
  const docRef = await addDoc(colRef, {
    ...move,
    createdAt: Date.now(), // útil para ordenar sin depender del formato de `date`
  });
  return docRef.id;
}

// Obtener los movimientos del usuario (más recientes primero)
export async function getUserMoves(uid?: string): Promise<Move[]> {
  const colRef = getUserMovesCollection(uid);
  const q = query(colRef, orderBy("createdAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => d.data() as Move);
}