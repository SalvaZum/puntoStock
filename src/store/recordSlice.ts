import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Move } from "../types";

const recordSlice = createSlice({
    name: 'records',
    initialState: [] as Move[],
    reducers: {
        addMove: (state, action: PayloadAction<Move>)=>{
            state.push(action.payload) 
        }
    }
})

export default recordSlice.reducer

export const { addMove } = recordSlice.actions
