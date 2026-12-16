import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
    admins: {},
    isLoading:false,
    isSuccess:false,
    isError:false,
};

//create async thunk for login admin
export const adminLogin = createAsyncThunk(
    "users/adminLogin",
    async (AdminData, { rejectWithValue }) => {
        try{
            const response = await axios.post("https://techconnect-fullstack-mini-project.onrender.com/adminLogin", {
                email: AdminData.email,
                password: AdminData.password,
            });
            return { ...response.data.user, role: "admin"};
        } catch (error) {
            alert("Invalid Admin Credentials");
            return rejectWithValue("Invalid Admin Credentials");
        }
    }
);

//create async thunk for logout admin
export const adminLogout = createAsyncThunk("/users/adminLogout", async () =>
{
    try {
        const response = await axios.post("https://techconnect-fullstack-mini-project.onrender.com/adminLogout");
    } catch (error) {}
});

export const adminSlice = createSlice(
    {
        name:"admins",
        initialState,
        reducers:
        {
            resetState: (state) => {
                state.isLoading = false;
                state.isSuccess = false;
                state.isError = false;
            },

        },

        //create extraReducers for monogDB(Dataabase) (Async data transfur from client to server)
        extraReducers: (builder) => {
            builder
  
                //Login Admin:
               .addCase(adminLogin.pending, (state) => {
                state.isLoading = true;
              })
              .addCase(adminLogin.fulfilled, (state,action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.admins = action.payload;
              })
              .addCase(adminLogin.rejected, (state) => {
                state.isLoading = false;
                state.isError = true;
              })

                //logout admin
                .addCase(adminLogout.pending, (state) => {
                state.isLoading = true;
              })
              .addCase(adminLogout.fulfilled, (state,action) => {
                state.isLoading = false;
                state.isSuccess = false;
                state.admins= null;
              })
              .addCase(adminLogout.rejected, (state) => {
                state.isLoading = false;
                state.isError = true;
              })
        },
    }
);
export const { resetState } = adminSlice.actions;
export default adminSlice.reducer;
