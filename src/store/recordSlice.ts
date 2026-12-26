import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Move } from "../types";

const recordSlice = createSlice({
    name: 'records',
    initialState: [] as Move[],
    reducers: {
        addMovesFromBD: (_state, action: PayloadAction<Move[]>) => {
                    return action.payload
        },
        addMove: (state, action: PayloadAction<Move>)=>{
            state.push(action.payload) 
        }
    }
})

export default recordSlice.reducer

export const { addMove, addMovesFromBD } = recordSlice.actions
