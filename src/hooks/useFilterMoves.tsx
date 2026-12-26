import { useMemo, useState } from "react";
import { formatDate } from "../utils/formatDate.ts";
import type { Move } from "../types.ts";

export function useFilterMoves({ listOfMoves }:{ listOfMoves: Move[] }){
    const today = formatDate()

    const [date, setDate] = useState<string>(today)
    const [category, setCategory] = useState<string>('')

    const changeDate = (event: React.ChangeEvent<HTMLInputElement>)=>{
        const valueInput = event.target.value
        setDate(valueInput)
    }
    const changeCategory = (event: React.ChangeEvent<HTMLSelectElement>)=>{
        setCategory(event.target.value)
    }

    const filterMoves = useMemo(()=>{
        return listOfMoves.filter(move => move.date === date && (category === '' || move.actionType === category))
    }, [category, date, listOfMoves])

    return  { filterMoves, date, changeDate, changeCategory }
}