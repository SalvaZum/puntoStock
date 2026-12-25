import { useState } from "react";
import { useRecordActions } from "./useRecordActions.tsx";
import { formatDate } from "../utils/formatDate.ts";

export function useFilterMoves(){
    const { listOfMoves } = useRecordActions()
    const today = formatDate()

    const [date, setDate] = useState<string>(today)

    const changeDate = (event: React.ChangeEvent<HTMLInputElement>)=>{
        const valueInput = event.target.value
        setDate(valueInput)
    }

    const filterMoves = listOfMoves.filter(move => move.date === date)

    return  { filterMoves, date, changeDate }
}