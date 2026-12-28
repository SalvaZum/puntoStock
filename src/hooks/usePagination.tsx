import { useState } from "react"

export function usePagination<Type>({ objectArray }:{ objectArray: Type[] }){
    const [currentPage, setCurrentPage] = useState(0)
    
    const RESULT_PER_PAGES = 10
    const objectArraySliced = objectArray.slice( currentPage * RESULT_PER_PAGES, (currentPage + 1) * RESULT_PER_PAGES )
    const totalPages = Math.ceil(objectArray.length / RESULT_PER_PAGES)
    const isFirst = currentPage === 0
    const isLast = currentPage === totalPages - 1

    return { objectArraySliced, isFirst, isLast, currentPage, setCurrentPage }
}