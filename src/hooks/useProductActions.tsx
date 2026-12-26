import { useAuth } from "../services/firebase.ts";
import { addUserProduct, adjustUserProductStock, deleteUserProduct, getUserProducts } from "../services/productsDB.ts"
import { useAppDispatch, useAppSelector } from "../store";
import { addProduct, addProductsFromBD, deleteProduct, sellProduct, subStock, sumStock } from "../store/productsSlice.ts"
import { ActionType, type Code, type Product } from '../types.ts';
import { useEffect } from "react";
import { formatDate } from "../utils/formatDate.ts";
import { formatMove } from "../utils/formatMove.ts";
import { useRecordActions } from "./useRecordActions.tsx";

export function useGetProducts(){
    const { user } = useAuth()
    const dispatch = useAppDispatch()
    
    useEffect(()=>{
        if (!user) {
            dispatch(addProductsFromBD([]))
            return
        }

        getUserProducts(user.uid).then(res=>{
            dispatch(addProductsFromBD(res))
        }).catch(err => 
            console.error(err)
        )

    }, [dispatch, user])
    return null
}

export function useProductActions(){
    const { user } = useAuth()
    // redux
    const listOfProducts = useAppSelector(state => state.products)
    const dispatch = useAppDispatch()
    const { addNewMove } = useRecordActions()    

    const handleDelete = async (code: Code)=>{
        if (!user) throw new Error("Usuario no autenticado");

        const response = confirm('¿Seguro quieres eliminar el producto?')
        if (!response) return
        
        await deleteUserProduct(code, user?.uid)
        dispatch(deleteProduct(code))
    }
    const handleSumStock = async (code: Code)=>{
        if (!user) throw new Error("Usuario no autenticado");

        await adjustUserProductStock(user.uid, code, 1)
        dispatch(sumStock(code))
    }
    const handleSubStock = async (code: Code)=>{
        if (!user) throw new Error("Usuario no autenticado");

        const productFound = listOfProducts.find((product) => product.code === code)
        if (!productFound || productFound.stock <= 0) return alert('Producto sin stock.')

        await adjustUserProductStock(user?.uid, code, -1)
        dispatch(subStock(code))
    } 
    const handleAddProduct = async (product: Product)=>{
        if (!user) throw new Error("Usuario no autenticado");

        const productFound = listOfProducts.find((pro) => pro.code === product.code || pro.name === product.name)
        if (productFound) return alert('El producto ya existe')

        await addUserProduct(product, user.uid) 
        dispatch(addProduct(product))
        addNewMove({ Move: formatMove({ infoProduct: product, action: ActionType.ENTRY, date: formatDate() })})
    }
    const handleSellProduct = async (product: Product)=>{
        if (!user) throw new Error("Usuario no autenticado");

        const productFound = listOfProducts.find((pro)=> pro.code === product.code || pro.name === product.name)
        const quantity = product.quantity ?? 0
        if (!productFound || productFound.stock <= 0 || quantity < 0) return alert('Producto sin stock.')
        
        await adjustUserProductStock(user.uid, product.code, -quantity)
        dispatch(sellProduct(product))
        addNewMove({ Move: formatMove({ infoProduct: product, action: ActionType.SELL, date: formatDate() })})
    }
    
    return { handleDelete, listOfProducts, handleSumStock, handleSubStock, handleAddProduct, handleSellProduct }
}
