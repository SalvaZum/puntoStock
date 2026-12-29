import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Move } from "../types";
import { fetchMoves, sellCart, sessionClosed } from "./thunks";

const recordSlice = createSlice({
    name: 'records',
    initialState: [] as Move[],
    reducers: {
        addMove: (state, action: PayloadAction<Move>)=>{
            state.push(action.payload) 
        }
    },
    // acciones creadas afuera (en thunks.ts) a las que este slice reacciona
    extraReducers: (builder) => {
        builder
            // llegaron los movimientos de Firebase: reemplazan la lista
            .addCase(fetchMoves.fulfilled, (_state, action) => action.payload)
            // la venta se guardo en Firebase: agrego sus movimientos
            .addCase(sellCart.fulfilled, (state, action) => { state.push(...action.payload) })
            // se cerro la sesion: lista vacia
            .addCase(sessionClosed, () => [])
    }
})

export default recordSlice.reducer

export const { addMove } = recordSlice.actions
 