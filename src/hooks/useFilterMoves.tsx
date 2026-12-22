import { useState } from "react";
import { useRecordActions } from "../hooks/recordActions.tsx";

export function getFormatedDate(){
    const fecha = new Date();

    const dd = String(fecha.getDate()).padStart(2, '0');
    const mm = String(fecha.getMonth() + 1).padStart(2, '0');
    const yyyy = fecha.getFullYear();
    
    return yyyy+'-'+mm+'-'+dd
}

export function useFilterMoves(){
    const { listOfMoves } = useRecordActions()
    const today = getFormatedDate()

    const [date, setDate] = useState<string>(today)

    const changeDate = (event: React.ChangeEvent<HTMLInputElement>)=>{
        const valueInput = event.target.value
        setDate(valueInput)
    }

    const filterMoves = listOfMoves.filter(move => move.date === date)

    return  { filterMoves, date, changeDate }
}