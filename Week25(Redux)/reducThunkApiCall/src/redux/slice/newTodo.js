import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchTodos } from "./todo";
import { act } from "react";

export const fetchData = createAsyncThunk('fetchTodos', async (api) => {
    const response = await fetch(api);
    return response.json()
});

const todoSlice = createSlice({
    name: "todo",
    initialState: {
        isLoading: false,
        data: null,
        isError: false
    },


    extraReducers: (builder) => {
        builder.addCase(fetchData.pending, (state, action) => {
            state.isLoading = true;
        });
        builder.addCase(fetchData.fulfilled, (state, action) => {
            state.isLoading = false;
            state.data = action.payload;
        })
        builder.addCase(fetchData.rejected, (state, action) => {
            console.log("Err", action.payload);
            state.isError = true;
        });
    }
})



export default todoSlice.reducer;
