import { useState } from "react";
import { ActionType } from "../types.ts";
import { useProductActions } from "./useProductActions.tsx";
import { formatFormData } from "../utils/formatFormData.ts";
import { toast } from "sonner";

export function useHandleAddProduct(){
    const { listOfProducts, handleAddProduct } = useProductActions()
    const [action, setAction] = useState<string>(ActionType.ENTRY)

    const handleSubmit = async (event:React.SubmitEvent<HTMLFormElement>)=>{
        event.preventDefault();
        
        const newForm = new FormData(event.target)
        const infoProduct = formatFormData({ newForm })
        if (!infoProduct.name  || !infoProduct.code || !infoProduct.price) return toast.error('Algun campo es invalido...')
        // the product already exists?
        const productFound = listOfProducts.find((product)=> product.code === infoProduct.code)
        
        if (productFound) return toast.error('Algun producto tiene el mismo nombre o codigo...')
        if (infoProduct.code.length > 13) return toast.error('El codigo del producto no puede superar los 13 digitos.')
            
        await handleAddProduct(infoProduct)
        event.target.reset()
    }

    return { handleSubmit, action, setAction }
} 