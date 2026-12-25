import { useState } from "react";
import { type Code, ActionType } from "../types";
import { useProductActions } from "./useProductActions";
import { useRecordActions } from "./useRecordActions.tsx";
import { formatFormData } from "../utils/formatFormData.ts";
import { formatMove } from "../utils/formatMove.ts";
import { formatDate } from "../utils/formatDate.ts";

export function useHandleForm(){
    const { listOfProducts, handleAddProduct, handleSellProduct } = useProductActions()
    const { addNewMove } = useRecordActions()

    const [action, setAction] = useState<string>(ActionType.ENTRY)
    const [cart, setCart] = useState<typeof listOfProducts>([])
    
    // entry, sell or query of product
    const handleSubmit = (event:React.SubmitEvent<HTMLFormElement>, action: string)=>{
        event.preventDefault();
        
        const newForm = new FormData(event.target)
        const infoProduct = formatFormData({ newForm })
        // the product already exists?
        const productFound = listOfProducts.find((product)=> product.code === infoProduct.code  && product.name === infoProduct.name)
        
        switch(action){
            case ActionType.ENTRY :{
                if (productFound) return alert('Ya existe un producto con el mismo codigo o nombre')
                    
                handleAddProduct(infoProduct)
                addNewMove({ Move: formatMove({ infoProduct, action: ActionType.ENTRY, date: formatDate() })})
                break
            }
            case ActionType.SELL : {
                if (!productFound || productFound.stock <= 0) return alert('Ningun producto concuerda con el codigo, o el nombre, o esta sin stock.')

                const productSell = {...productFound, quantity: infoProduct.quantity, method: infoProduct.method}
                setCart(prev => [...prev, productSell])
                break
            }
        }

        event.target.reset()
    }
    const deleteFromCart = (code: Code)=>{
        const newCart = cart.filter(item => item.code !== code)
        setCart(newCart)
    }
    // 
    const saleCart = ()=>{
        if (cart.length === 0 ) return alert('No hay productos agregados')

        for (const item of cart){    
            const productFound = listOfProducts.find((product)=> product.code === item.code  && product.name === item.name)
            const quantity = item.quantity ?? 0
            
            if (!productFound || quantity <= 0 || productFound?.stock - quantity < 0) return alert('La cantidad ingresada no es valida o supera el stock disponible.')
            
            handleSellProduct(item)
            addNewMove({ Move: formatMove({ infoProduct: item, action: ActionType.SELL, date: formatDate() })})
            setCart([])
        } 
    }

    return { handleSubmit, action, setAction, cart, saleCart, deleteFromCart }
}