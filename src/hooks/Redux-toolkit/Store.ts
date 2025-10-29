import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./Auth/AuthSlice";
import productReducer from './Product/productSlice';

export const Store = configureStore({
    reducer: {
        auth: authReducer,
        products: productReducer  

    },
})

export type RootState = ReturnType<typeof Store.getState> 
export type AppDispatch = typeof Store.dispatch