import {configureStore} from "@reduxjs/toolkit";
import adminReducer from "./Features/AdminSlice";
import usersReducer from "./Features/UserSlice";
import teamsReducer from "./Features/TeamSlice"; 
import chatReducer from "./Features/ChatSlice";
export const store = configureStore(
    {
        reducer:{
            admins: adminReducer,
            users: usersReducer,
            teams: teamsReducer,
            chats:chatReducer,
        },
    });