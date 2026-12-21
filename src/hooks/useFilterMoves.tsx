import { useState } from "react";
import { useRecordActions } from "../hooks/recordActions.tsx";

export function useFilterMoves(){
    const { listOfMoves } = useRecordActions()

    const thisMonth = new Date().getMonth() + 1
    const [date, setDate] = useState<number>(thisMonth)

    const changeDate = (event: React.ChangeEvent<HTMLSelectElement>)=>{
        const valueSelector = event.target.value
        setDate(Number(valueSelector))
    }

    const filterMoves = listOfMoves.filter(move => move.date === date)

    return  { filterMoves, date, changeDate }
}