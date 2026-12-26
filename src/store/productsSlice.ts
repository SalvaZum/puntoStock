import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Code, Product } from "../types.d.ts";

export const productsSlice = createSlice({
    name: 'products',
    initialState: [] as Product[],
    reducers: {
        addProductsFromBD: (_state, action: PayloadAction<Product[]>) => {
            return action.payload
        },
        deleteProduct: (state, action: PayloadAction<Code>) => {
            const code = action.payload
            return state.filter((product) => product.code !== code )
        },
        addProduct: (state, action: PayloadAction<Product>) => {
            const alreadyExists = state.find((product)=>product.code === action.payload.code || product.name === action.payload.name)
            if (alreadyExists) return alert('Ya existe un producto con el mismo codigo o nombre')
            
            state.push(action.payload)
        },
        sellProduct: (state, action: PayloadAction<Product>) => {
            const productExists = state.find((product)=>product.code === action.payload.code || product.name === action.payload.name)
            if (!action.payload.quantity) return alert('Ya existe un producto con el mismo codigo o nombre')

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

export const { deleteProduct, addProduct, sellProduct, sumStock, subStock, addProductsFromBD } = productsSlice.actions;
