import { configureStore } from "@reduxjs/toolkit";
import productsReducer from './productsSlice.ts'
import recordReducer from './recordSlice.ts'
import { useDispatch, useSelector, type TypedUseSelectorHook } from "react-redux";


export const store = configureStore({
    reducer: {
        products: productsReducer,
        record: recordReducer
    }
})

// obtenemos el estado con store.getState
// con typeof obtenemos su tipo
// ReturnType devuelve ese tipo
export type RootType = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

// tipamos el useSelector y useDispatch una sola vez
export const useAppSelector: TypedUseSelectorHook<RootType> = useSelector
export const useAppDispatch: () => AppDispatch = useDispatch
 