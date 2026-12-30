import { useMemo, useState } from "react";
import type { Product } from "../types.d.ts";

export function useFiltersProduct({ listOfProducts } : { listOfProducts: Product[] }){
    const [input, setInput] = useState('')
    const [sort, setSort] = useState('STOCK')

    const filterProducts = (event: React.ChangeEvent<HTMLInputElement>)=>{
        const value = event.target.value
        if (!value) return setInput('')
        setInput(value)
    }

    const filteredProducts = useMemo(()=>{
        return listOfProducts.filter((product) => product.name.toLocaleLowerCase().includes(input.toLocaleLowerCase()) || product.code.includes(input))
    }, [input, listOfProducts])

    const sortedProduct = useMemo(()=>{
        if (sort === 'STOCK') return filteredProducts.toSorted((a, b)=> a.stock - b.stock)
        if (sort === 'CODE') return filteredProducts.toSorted((a, b)=> a.code.localeCompare(b.code))
        if (sort === 'PRICE') return filteredProducts.toSorted((a, b)=> a.price - b.price)
        if (sort === 'NAME') return filteredProducts.toSorted((a, b)=> a.name.toLocaleLowerCase().localeCompare(b.name.toLocaleLowerCase()))
        
        return filteredProducts
    }, [sort, filteredProducts])

    return { input, setInput, sortedProduct, filterProducts, setSort }
}
