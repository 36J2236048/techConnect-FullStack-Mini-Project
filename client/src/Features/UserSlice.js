import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
    users: {},
    isLoading:false,
    isSuccess:false,
    isError:false,
};

//create async thunk for register user (student), users means the slice name.
export const registerUser = createAsyncThunk("users/registerUser",
    async(UsersData)=>
    {
        try
        {
            const response = await
            axios.post("https://techconnect-fullstack-mini-project.onrender.com/registerUser", {
                username:UsersData.username,
                email:UsersData.email,
                password:UsersData.password,
                specialization:UsersData.specialization,
                certificate:UsersData.certificate,
            });
            console.log(response);
            const user = response.data.user;
            return user;
        }
        catch(error)
        {
            console.log(error);
        }
    }
);

//create async thunk for login user (student), users means the slice name.
export const login = createAsyncThunk("users/login",
    async(UsersData)=>
    {
        try
        {
            const response = await
            axios.post("https://techconnect-fullstack-mini-project.onrender.com/login", {
                email:UsersData.email,
                password:UsersData.password,
            });
            console.log(response);
            const user = response.data.user;
            return user;
        }
        catch(error)
        {
           const err = "Invalid Credentials";
           alert(err);
           throw new Error(err);
        }
    }
);

//create sync thunk for logout user (student)
export const logout = createAsyncThunk("/users/logout", async () =>
{
    try {
        const response = await axios.post("https://techconnect-fullstack-mini-project.onrender.com/logout");
    } catch (error) {}
});


//create user slice

export const userSlice = createSlice(
    {
        name:"users",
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
            //registerUser:
              .addCase(registerUser.pending, (state) => {
                state.isLoading = true;
              })
              .addCase(registerUser.fulfilled, (state,action) => {
                state.isLoading = false;
                state.isSuccess = true;
              })
              .addCase(registerUser.rejected, (state) => {
                state.isLoading = false;
                state.isError = true;
              })

              //Login user (student):
               .addCase(login.pending, (state) => {
                state.isLoading = true;
              })
              .addCase(login.fulfilled, (state,action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.user = action.payload;
              })
              .addCase(login.rejected, (state) => {
                state.isLoading = false;
                state.isError = true;
              })

              //logout user (student)
               .addCase(logout.pending, (state) => {
                state.isLoading = true;
              })
              .addCase(logout.fulfilled, (state,action) => {
                state.isLoading = false;
                state.isSuccess = false;
                state.user= null;
              })
              .addCase(logout.rejected, (state) => {
                state.isLoading = false;
                state.isError = true;
              })
        },
    }
);
export const { resetState } = userSlice.actions;
export default userSlice.reducer;
