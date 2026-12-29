import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Code, Product } from "../types.d.ts";
import { fetchProducts, sellCart, sessionClosed } from "./thunks";

export const productsSlice = createSlice({
    name: 'products',
    initialState: [] as Product[],
    // acciones propias de este slice
    reducers: {
        deleteProduct: (state, action: PayloadAction<Code>) => {
            const code = action.payload
            return state.filter((product) => product.code !== code )
        },
        addProduct: (state, action: PayloadAction<Product>) => {
            const alreadyExists = state.find((product)=>product.code === action.payload.code || product.name === action.payload.name)
            if (alreadyExists) return
            
            state.push(action.payload)
        },
        sumStock: (state, action: PayloadAction<Code>) => {
            const productExists = state.find((product)=>product.code === action.payload)
            if (productExists) productExists.stock += 1
        },
        subStock: (state, action: PayloadAction<Code>) => {
            const productExists = state.find((product)=>product.code === action.payload)
            if (productExists) productExists.stock -= 1
        }
    },
    // acciones creadas afuera (en thunks.ts) a las que este slice reacciona
    extraReducers: (builder) => {
        builder
            // llegaron los productos de Firebase: reemplazan la lista
            .addCase(fetchProducts.fulfilled, (_state, action) => action.payload)
            // la venta se guardo en Firebase: descuento el stock en pantalla
            .addCase(sellCart.fulfilled, (state, action) => {
                for (const move of action.payload) {
                    const product = state.find((p) => p.code === move.codeProduct)
                    if (product) product.stock -= move.quantity ?? 0
                }
            })
            // se cerro la sesion: lista vacia
            .addCase(sessionClosed, () => [])
    }
})

export default productsSlice.reducer

export const { deleteProduct, addProduct, sumStock, subStock } = productsSlice.actions;
 