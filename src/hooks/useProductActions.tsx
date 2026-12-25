import { useAppDispatch, useAppSelector } from "../store";
import { addProduct, deleteProduct, sellProduct, subStock, sumStock} from "../store/productsSlice.ts"
import type { Code, Product } from '../types.d.ts';

export function useProductActions(){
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
    const handleAddProduct = (product: Product)=>{
        dispatch(addProduct(product))
    }
    const handleSellProduct = (product: Product)=>{
        dispatch(sellProduct(product))
    }
    
    return { handleDelete, listOfProducts, handleSumStock, handleSubStock, handleAddProduct, handleSellProduct }
}