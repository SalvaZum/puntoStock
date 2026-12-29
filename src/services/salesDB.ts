import { collection, doc, runTransaction } from "firebase/firestore";
import { ActionType, type Move, type Product } from "../types";
import { formatDate } from "../utils/formatDate";
import { formatMove } from "../utils/formatMove";
import { db } from "./firebase";

// Se guarda todo el carrito o no se guarda nada
export async function sellCartInDB(uid: string, cart: Product[], method: string): Promise<Move[]> {
  const productRef = (code: string) =>
    doc(db, "users", uid, "products", encodeURIComponent(code.trim()));

  return runTransaction(db, async (tx) => {
    // 1. Primero todas las lecturas (Firestore lo exige)
    const snaps = await Promise.all(cart.map((item) => tx.get(productRef(item.code))));

    // 2. Después todas las escrituras
    return cart.map((item, i) => {
      const quantity = item.quantity ?? 0;
      const stock = Number(snaps[i].data()?.stock ?? 0);
      if (quantity <= 0 || quantity > stock) throw new Error(`Stock insuficiente: ${item.name}`);

      const move = formatMove({
        infoProduct: { ...item, method },
        action: ActionType.SELL,
        date: formatDate(),
      });
      tx.update(productRef(item.code), { stock: stock - quantity, updatedAt: new Date().toISOString() });
      tx.set(doc(collection(db, "users", uid, "moves")), { ...move, createdAt: Date.now() });
      return move;
    });
  });
}
