import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Code, Product } from "../types.d.ts";

const initialState: Product[] = [
    {
        name: 'libro', 
        code:'0123456789', 
        price: 100, 
        stock: 10,
    },
    {
        name: 'libro 2', 
        code:'1123456789', 
        price: 100, 
        stock: 10,
    },
    {
        name: 'libro 3', 
        code:'2123456789', 
        price: 100, 
        stock: 10,
    },
]

export const productsSlice = createSlice({
    name: 'products',
    initialState,
    reducers: {
        deleteProduct: (state, action: PayloadAction<Code>) => {
            const code = action.payload
            return state.filter((product) => product.code !== code )
        },
        addProduct: (state, action: PayloadAction<Product>) => {
            const alreadyExists = state.find((product)=>product.code === action.payload.code)
            if (alreadyExists) return alert('Ya existe un producto con el mismo codigo')
            
            state.push(action.payload)
        },
        sellProduct: (state, action: PayloadAction<Product>) => {
            const productExists = state.find((product)=>product.code === action.payload.code)
            if (!action.payload.quantity) return 

            if (productExists && productExists.stock > 0){
                productExists.stock -= action.payload.quantity
            } else {
                alert('El producto no existe, o su stock es cero')
            }
        },
        sumStock: (state, action: PayloadAction<Code>) => {
            const productExists = state.find((product)=>product.code === action.payload)
            if (!productExists) return alert('Error al sumar stock')
            
            productExists.stock += 1
        },
        subStock: (state, action: PayloadAction<Code>) => {
            const productExists = state.find((product)=>product.code === action.payload)
            if (!productExists) return alert('Error al sumar stock')
            
            productExists.stock -= 1
        }
    }
})

export default productsSlice.reducer

export const { deleteProduct, addProduct, sellProduct, sumStock, subStock } = productsSlice.actions;
