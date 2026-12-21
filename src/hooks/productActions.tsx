import { useState } from "react";
import { useAppDispatch, useAppSelector } from "../store";
import { deleteProduct, addProduct, sellProduct, subStock, sumStock} from "../store/productsSlice.ts"
import type { ActionTypeMove, Code, Move, Product } from "../types.d.ts";
import { useRecordActions } from "./recordActions.tsx";

const formatFormData = ({ newForm }:{ newForm: FormData })=>{
    const product: Product = {
        name: newForm.get('name') as string,
        code: newForm.get('code') as string,
        price: Number(newForm.get('price')),
        stock: Number(newForm.get('stock')),
        quantity: Number(newForm.get('quantity')),
    }

    return product
}
const sendNewMove = ({ infoProduct, action }:{ infoProduct: Product, action: ActionTypeMove })=>{
    const move: Move = {
        nameProduct: infoProduct.name,
        codeProduct: infoProduct.code,
        actionType: action,
        quantity: action === 'ENTRY' ? infoProduct.stock : infoProduct.quantity
    }

    return move
}

export function useProductActions(){
    const [productSelected, setProductSelected] = useState<Product>()
    // action from recordActions
    const { addNewMove } = useRecordActions()
    // actions of Redux
    const dispatch = useAppDispatch();
    const listOfProducts = useAppSelector(state => state.products)

    // eliminar producto
    const handleDelete = (code: Code)=>{
        const response = confirm('¿Seguro quieres eliminar el producto?')
        if (!response) return
        dispatch(deleteProduct(code))
    }
    // agregar stock producto
    const handleSumStock = (code: Code)=>{
        dispatch(sumStock(code))
    }
    // quitar stock producto
    const handleSubStock = (code: Code)=>{
        const productFound = listOfProducts.find((product)=>product.code === code)
        if (!productFound || productFound.stock <= 0) return alert('Producto sin stock.')
        dispatch(subStock(code))
    }
    // entry, sell or query of product
    const handleSubmit = (event:React.SubmitEvent<HTMLFormElement>, action: string)=>{
        event.preventDefault();
        
        const newForm = new FormData(event.target)
        const infoProduct = formatFormData({ newForm })
        // the product already exists?
        const productFound = listOfProducts.find((product)=> product.code === infoProduct.code && product.name === infoProduct.name)
        
        switch(action){
            case 'ENTRY':{
                if (productFound) return alert('Ya existe un producto con el mismo codigo o nombre')
                dispatch(addProduct(infoProduct))
                
                addNewMove({ Move: sendNewMove({ infoProduct, action: 'ENTRY' }) })
                break
            }
            case 'SELL': {
                if (!productFound || productFound.stock <= 0) return alert('Ningun producto concuerda con el codigo, o el nombre, o esta sin stock.')
                const quantity = infoProduct.quantity ?? 0
                if (quantity <= 0 || productFound.stock - quantity < 0) return alert('La cantidad ingresada no es valida o supera el stock disponible.')
                dispatch(sellProduct(infoProduct))

                addNewMove({ Move: sendNewMove({ infoProduct, action: 'SELL' }) })

                break
            }
            case 'QUERY':{
                const newProduct = listOfProducts.find(product => product.code === infoProduct.code)
                setProductSelected(newProduct)
                break
            }
        }
    }

    return { handleDelete, handleSubmit, listOfProducts, productSelected, handleSumStock, handleSubStock }
}