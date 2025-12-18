// ye har ek component ke liye banate hei 

import { createSlice } from "@reduxjs/toolkit";
const cartSlice = createSlice({
    name:"Cart",
    initialState:[],
    reducers:{
        // yahaan se par hme specific component wise jo bhi function chahye yahi likhte hei 
        addItem:(state,action)=>{
           
            state.push(action.payload)
        },
    }
})

// exporting the reducer or specific payload 
export const {addItem} = cartSlice.actions;
export default cartSlice.reducer;