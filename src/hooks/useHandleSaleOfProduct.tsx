import { useState, useMemo } from "react";
import { toast } from "sonner";
import type { Code } from "../types";
import { useProductActions } from "./useProductActions";

export function useHandleSaleOfProduct(){
    const { listOfProducts, handleSellCart } = useProductActions()
    const [cart, setCart] = useState<typeof listOfProducts>([])
    const [method, setMethod] = useState<string>('')
    const [isSelling, setIsSelling] = useState<boolean>(false)

    const addToCart = (code: Code)=>()=>{
        const productFound = listOfProducts.find((product) => product.code === code);
        if (!productFound) return toast.error('El producto no existe');
        if (productFound.stock <= 0) return toast.error('Stock insuficiente')

        const newCart = {...productFound, quantity: 1}
        // check if the product is already in the cart
        const productIndexInCart = cart.findIndex((product) => product.code === code);
        if (productIndexInCart !== -1) {
            const updatedCart = [...cart];
            updatedCart[productIndexInCart].quantity = (updatedCart[productIndexInCart].quantity ?? 1) + 1;
            return setCart(updatedCart);
        }else{
            setCart((prevCart) => [...prevCart, newCart]);
        }

    }
    const handleSumQuantity = (code: Code)=>()=>{
        setCart((prevCart) =>
            prevCart.map((item) =>
                item.code === code
                    ? { ...item, quantity: (item.quantity ?? 1) + 1 }
                    : item
            )
        );
    }
    const handleSubQuantity = (code: Code)=>()=>{
        setCart((prevCart) =>
            prevCart.map((item) => {
                const nextQty = (item.quantity ?? 1) - 1;
                if (nextQty <= 0) return item;

                if (item.code === code) return { ...item, quantity: nextQty }
                return item
             }
            )
        );
    }
    const deleteFromCart = (code: Code)=>()=>{
        const newCart = cart.filter(item => item.code !== code)
        setCart(newCart)
    }
    const saleCart = async ()=>{
        if (isSelling) return toast.error('Ya se esta procesando una venta...')
        if (cart.length === 0 ) return toast.error('No hay productos agregados...')
        if (!method) return toast.error('Debe seleccionar un metodo de pago...')
            
        // 1. Acumular cantidad pedida por producto
        const requestedByCode = new Map<string, number>();

        for (const item of cart) {
            const quantity = item.quantity ?? 0;
            const productFound = listOfProducts.find((product) => product.code === item.code);

            if (!productFound)  return toast.error('El producto no existe');
            if (productFound.stock <= 0) return toast.error('Stock insuficiente')
            if (quantity <= 0) return toast.error('No puede vender una cantidad menor a cero.')

            const totalRequested = (requestedByCode.get(item.code) ?? 0) + quantity;
            
            if (totalRequested > productFound.stock) return toast.error("La cantidad ingresada no es valida o supera el stock disponible.")
            
                requestedByCode.set(item.code, totalRequested);
        }
        // 2. Ejecutar la venta completa
        setIsSelling(true)
        try {
            await handleSellCart(cart, method)
            setCart([])
            toast.success('Venta registrada con exito!')
        } catch {
            toast.error('No se pudo registrar la venta. No se desconto nada, proba de nuevo.')
        } finally {
            setIsSelling(false)
        }
    }

    const total = useMemo(()=>{
        return cart.reduce((acum, product) => acum + product.price * (product.quantity ?? 0), 0)
    }, [cart])

    return { method, setMethod, cart, addToCart, deleteFromCart, handleSumQuantity, handleSubQuantity, saleCart, isSelling, total }
}
