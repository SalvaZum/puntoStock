import { useAppDispatch, useAppSelector } from "../store";
import { addMove } from "../store/recordSlice.ts";
import type { Move } from "../types.d.ts";

export function useRecordActions(){
    const dispatch = useAppDispatch()
    const listOfMoves = useAppSelector(state => state.record)

    const addNewMove = ({ Move } : { Move: Move})=>{
        dispatch(addMove(Move))
    }

    return { addNewMove, listOfMoves }
}