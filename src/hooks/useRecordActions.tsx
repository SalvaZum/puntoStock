import { useAuth } from "../services/firebase.ts";
import { addUserMove } from "../services/movesDB.ts";
import { useAppDispatch, useAppSelector } from "../store/index.ts";
import { addMove } from "../store/recordSlice.ts";
import type { Move } from "../types.ts";

export function useRecordActions(){
    const { user } = useAuth()
    
    const dispatch = useAppDispatch()
    const listOfMoves = useAppSelector(state => state.record)

    const addNewMove = async ({ Move } : { Move: Move })=>{
        if (!user) throw new Error('Usuario no autenticado')

        await addUserMove(Move, user.uid)
        dispatch(addMove(Move))
    }

    return { addNewMove, listOfMoves }
}