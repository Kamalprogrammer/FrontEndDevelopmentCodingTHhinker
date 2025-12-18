import { configureStore } from "@reduxjs/toolkit";
import  userDetailes  from "../features/userDetailes.slice";

export const store = configureStore({
    reducer:{
        app:userDetailes,
    },
})


// import { configureStore} from '@reduxjs/toolkit'

// export const store = configureStore({

// })