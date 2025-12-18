import { createSlice, createAsyncThunk, rejectWithValue } from "@reduxjs/toolkit";
import axios from 'axios'
// create action 
// data will come from form 


// Create  User 
export const createUser = createAsyncThunk("createUser", async (data) => {
    try {
        const response = await axios.post("https://6909ea0b1a446bb9cc20930a.mockapi.io/crud", data)
        const result = response.data;
        return result;
    } catch (err) {
        // console.log(err);
        return rejectWithValue(err)

    }
})



// reading action 
export const showData = createAsyncThunk("showData", async (rejectWithValue) => {
    try {
        const response = await axios.get("https://6909ea0b1a446bb9cc20930a.mockapi.io/crud")
        const data = response.data;
        return data;
    } catch (error) {
        return rejectWithValue(error);
    }
});


// delete User 
export const deleteUser = createAsyncThunk("deleteUser", async (id, { rejectWithValue }) => {
    try {
        const response = await axios.delete(`https://6909ea0b1a446bb9cc20930a.mockapi.io/crud/${id}`)
        const result = response.data;
        return result;
    } catch (error) {
        return rejectWithValue(error);
    }
});


// update/Edit Section 

export const updateUser = createAsyncThunk("updateUser", async (updateData, { rejectWithValue }) => {
    try {
        console.log("updated Data ", updateData)
        const response = await axios.put(`https://6909ea0b1a446bb9cc20930a.mockapi.io/crud/${updateData.id}`, updateData);

        const result = response.data;
        return result;
    } catch (error) {
        return rejectWithValue(error.response?.data || error.message);
    }

})



export const userDetailes = createSlice({
    name: "userDetailes",
    initialState: {
        users: [],
        isLoading: false,
        isError: null
    },

    extraReducers: (builder) => {
             builder.addCase(createUser.pending, (state) => {
                state.isLoading = true;
            }),
            builder.addCase(createUser.fulfilled, (state, action) => {
                state.isLoading = false;
                state.users.push(action.payload);
            }),
            builder.addCase(createUser.rejected, (state, action) => {
                state.isError = true;
                // console.log("err",action.payload)
                state.isError = action.payload.message;
                // this is for adding error into the state 

            }),



            // for reading data handling 

            builder.addCase(showData.pending, (state, action) => {
                state.isError = true;
            }),
            builder.addCase(showData.fulfilled, (state, action) => {
                state.isError = false;
                state.users = action.payload;
            }),
            builder.addCase(showData.rejected, (state, action) => {
                state.isError = true;
                state.isError = action.payload.message;
            }),

            // deleteing User 

            builder.addCase(deleteUser.pending, (state, action) => {
                state.isLoading = true;

            }),
            builder.addCase(deleteUser.fulfilled, (state, action) => {
                state.isLoading = false;
                console.log("delete Action Id : ", action.payload)
                const { id } = action.payload;

                if (id) {
                    state.users = state.users.filter((el) => el.id !== id)
                }
            }),
            builder.addCase(deleteUser.rejected, (state, action) => {
                state.isError = true;
                state.isError = action.payload.message;
            }),

            // update Operation 
            builder.addCase(updateUser.pending, (state) => {
                state.isLoading = true;
            }),
            builder.addCase(updateUser.fulfilled, (state, action) => {
                state.isLoading = false;
                state.users = state.users.map((el) => el.id === action.payload ? action.payload : el);
            }),
            builder.addCase(updateUser.rejected, (state, action) => {
                state.isError = true;
                // console.log("err",action.payload)
                state.isError = action.payload.message;
                // this is for adding error into the state 

            })
    }

})

export default userDetailes.reducer