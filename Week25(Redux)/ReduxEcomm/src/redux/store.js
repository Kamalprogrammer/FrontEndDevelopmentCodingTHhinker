import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./slices/cartSlice"
// jitne bhi slices hei unko yahaan par import kro 
// reducer mei add kar do 
export const store  = configureStore({
    reducer:{
        cart:cartReducer,
    },
    devTools:true,
})