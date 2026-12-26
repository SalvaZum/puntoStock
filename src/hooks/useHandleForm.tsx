import { useMemo, useState } from "react";
import { type Code, ActionType } from "../types";
import { useProductActions } from "./useProductActions";
import { formatFormData } from "../utils/formatFormData.ts";
import { toast } from "sonner";

export function useHandleForm(){
    const { listOfProducts, handleAddProduct, handleSellProduct } = useProductActions()

    const [action, setAction] = useState<string>(ActionType.ENTRY)
    const [cart, setCart] = useState<typeof listOfProducts>([])
     
    // entry, sell or query of product
    const handleSubmit = async (event:React.SubmitEvent<HTMLFormElement>, action: string)=>{
        event.preventDefault();
        
        const newForm = new FormData(event.target)
        const infoProduct = formatFormData({ newForm })
        // the product already exists?
        const productFound = listOfProducts.find((product)=> product.code === infoProduct.code  && product.name === infoProduct.name)
        
        switch(action){
            case ActionType.ENTRY :{
                if (productFound) return toast.error('Algun producto tiene el mismo nombre o codigo...')
                if (infoProduct.code.length > 10) return toast.error('El codigo del producto no puede superar los 10 digitos.')
                    
                await handleAddProduct(infoProduct)
                break
            }
            case ActionType.SELL : {
                if (!productFound)  return toast.error('El producto no existe');
                if (productFound.stock <= 0) return toast.error('Stock insuficiente')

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
    const saleCart = async ()=>{
        if (cart.length === 0 ) return toast.error('No hay productos agregados...')

        // 1. Acumular cantidad pedida por producto
        const requestedByCode = new Map<string, number>();

        for (const item of cart) {
            const quantity = item.quantity ?? 0;
            const productFound = listOfProducts.find((product) => product.code === item.code && product.name === item.name);

            if (!productFound)  return toast.error('El producto no existe');
            if (productFound.stock <= 0) return toast.error('Stock insuficiente')
            if (quantity <= 0) return toast.error('No puede vender una cantidad menor a cero.')

            const totalRequested = (requestedByCode.get(item.code) ?? 0) + quantity;
            
            if (totalRequested > productFound.stock) return toast.error("La cantidad ingresada no es valida o supera el stock disponible.")
            
                requestedByCode.set(item.code, totalRequested);
        }
        // 2. Ejecutar ventas
        for (const item of cart){
            await handleSellProduct(item)
        }
        setCart([])
    }
    
    const total = useMemo(()=>{
        return cart.reduce((acum, product) => acum + product.price * (product.quantity ?? 0), 0)
    }, [cart])
    

    return { handleSubmit, action, setAction, cart, saleCart, deleteFromCart, total }
} 