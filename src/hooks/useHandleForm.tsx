import { useState } from "react";
import { type Code, ActionType } from "../types";
import { useProductActions } from "./useProductActions";
import { formatFormData } from "../utils/formatFormData.ts";

export function useHandleForm(){
    const { listOfProducts, handleAddProduct, handleSellProduct } = useProductActions()

    const [action, setAction] = useState<string>(ActionType.ENTRY)
    const [cart, setCart] = useState<typeof listOfProducts>([])
    const [total, setTotal] = useState<number>(0)
     
    // entry, sell or query of product
    const handleSubmit = async (event:React.SubmitEvent<HTMLFormElement>, action: string)=>{
        event.preventDefault();
        
        const newForm = new FormData(event.target)
        const infoProduct = formatFormData({ newForm })
        // the product already exists?
        const productFound = listOfProducts.find((product)=> product.code === infoProduct.code  && product.name === infoProduct.name)
        
        switch(action){
            case ActionType.ENTRY :{
                if (productFound) return alert('Ya existe un producto con el mismo codigo o nombre')
                    
                await handleAddProduct(infoProduct)
                break
            }
            case ActionType.SELL : {
                if (!productFound || productFound.stock <= 0) return alert('Ningun producto concuerda con el codigo, o el nombre, o esta sin stock.')

                const productSell = {...productFound, quantity: infoProduct.quantity, method: infoProduct.method}
                setTotal(prev => prev + productFound.price * (infoProduct.quantity ?? 0))
                setCart(prev => [...prev, productSell])
                break
            }
        }

        event.target.reset()
    }
    const deleteFromCart = (code: Code, price: number)=>{
        const newCart = cart.filter(item => item.code !== code)
        const newTotal = total - price
        
        setCart(newCart)
        setTotal(newTotal)
    }
    const saleCart = async ()=>{
        if (cart.length === 0 ) return alert('No hay productos agregados')

        // 1. Acumular cantidad pedida por producto
        const requestedByCode = new Map<string, number>();

        for (const item of cart) {
            const quantity = item.quantity ?? 0;
            const productFound = listOfProducts.find((product) => product.code === item.code && product.name === item.name);

            if (!productFound || quantity <= 0) {
            return alert("La cantidad ingresada no es valida o supera el stock disponible.");
            }

            const totalRequested = (requestedByCode.get(item.code) ?? 0) + quantity;
            if (totalRequested > productFound.stock) {
            return alert("La cantidad ingresada no es valida o supera el stock disponible.");
            }
            requestedByCode.set(item.code, totalRequested);
        }
        // 2. Ejecutar ventas
        for (const item of cart){
            await handleSellProduct(item)
        }
        setCart([])
    }

    return { handleSubmit, action, setAction, cart, saleCart, deleteFromCart, total }
} 