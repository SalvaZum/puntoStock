import { createAction, createAsyncThunk } from "@reduxjs/toolkit";
import type { Move, Product } from "../types";
import { getUserProducts } from "../services/productsDB";
import { getUserMoves } from "../services/movesDB";
import { sellCartInDB } from "../services/salesDB";

// Accion simple: avisa que se cerro la sesion. No habla con Firebase.
export const sessionClosed = createAction("session/closed");

// Thunks: hablan con Firebase. Cada uno avisa solo cuando empieza (pending),
// cuando sale bien (fulfilled) y cuando falla (rejected).
export const fetchProducts = createAsyncThunk("products/fetch", (uid: string) => getUserProducts(uid));

export const fetchMoves = createAsyncThunk("moves/fetch", (uid: string) => getUserMoves(uid));

// Devuelve los movimientos creados: es lo que los slices reciben en action.payload
export const sellCart = createAsyncThunk(
  "sales/sellCart",
  async ({ uid, cart, method }: { uid: string; cart: Product[]; method: string }): Promise<Move[]> =>
    sellCartInDB(uid, cart, method)
);
