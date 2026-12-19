import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Move } from "../types";

const initialState: Move[] = [
    {
        nameProduct: 'libro',
        codeProduct: '0123456789',
        actionType: 'ENTRY',
        quantity: 1
    }
]

const recordSlice = createSlice({
    name: 'records',
    initialState,
    reducers: {
        addMove: (state, action: PayloadAction<Move>)=>{
            state.push(action.payload) 
        }
    }
})

export default recordSlice.reducer

export const { addMove } = recordSlice.actions
