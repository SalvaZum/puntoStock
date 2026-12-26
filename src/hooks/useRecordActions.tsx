import { useEffect } from "react";
import { useAuth } from "../services/firebase.ts";
import { addUserMove, getUserMoves } from "../services/movesDB.ts";
import { useAppDispatch, useAppSelector } from "../store/index.ts";
import { addMove, addMovesFromBD } from "../store/recordSlice.ts";
import type { Move } from "../types.ts";

export function useRecordActions(){
    const { user, isLoading } = useAuth()
    
    const dispatch = useAppDispatch()
    const listOfMoves = useAppSelector(state => state.record)

    useEffect(()=>{
        if (!user || isLoading) return

        getUserMoves(user.uid)
        .then((data)=>{
            dispatch(addMovesFromBD(data))
        })

    }, [dispatch, isLoading, user])

    const addNewMove = async ({ Move } : { Move: Move})=>{
        if (!user) throw new Error('Usuario no autenticado')

        await addUserMove(Move, user.uid)
        dispatch(addMove(Move))
    }

    return { addNewMove, listOfMoves }
}