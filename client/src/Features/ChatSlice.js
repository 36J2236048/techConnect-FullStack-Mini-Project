
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
    chats: [],
    status: "idle",
    error: null,
};

// Save chat message
export const saveChat = createAsyncThunk(
    "chats/saveChat",
    async (chatData, { rejectWithValue }) => {
        try {
            const response = await axios.post(
                "https://techconnect-fullstack-mini-project.onrender.com/saveChat",
                {
                    Msg: chatData.Msg,
                    email: chatData.email,
                    teamId: chatData.teamId,
                }
            );

            return response.data.post;

        } catch (error) {
            return rejectWithValue(error.response?.data?.error || error.message);
        }
    }
);

// Get chats for a specific team
export const getChats = createAsyncThunk(
    "chats/getChats",
    async (teamId, { rejectWithValue }) => {
        try {
            const response = await axios.get(
                `https://techconnect-fullstack-mini-project.onrender.com/getChats/${teamId}`
            );

            return response.data.posts;

        } catch (error) {
            return rejectWithValue(error.response?.data?.error || error.message);
        }
    }
);


//----deleting messages---
export const deleteMsg = createAsyncThunk(
  "chats/deleteMsg",
  async (MsgId) => {
    try {
      const response = await axios.delete(
        `https://techconnect-fullstack-mini-project.onrender.com/deleteMsg/${MsgId}`
      );

      const post = response.data.post; // The deleted post returned by the API

      return post; // Return the deleted post to Redux
    } catch (error) {
      console.log(error);
    }
  }
);


const ChatSlice = createSlice({
    name: "chats",
    initialState: initialState,
    reducers: {},

    extraReducers: (builder) => {
        builder

            // Save message
            .addCase(saveChat.pending, (state) => {
                state.status = "loading";
            })

            .addCase(saveChat.fulfilled, (state, action) => {
                state.status = "succeeded";

                state.chats.unshift(action.payload);
            })

            .addCase(saveChat.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.payload;
            })

            // Get messages
            .addCase(getChats.pending, (state) => {
                state.status = "loading";
            })

            .addCase(getChats.fulfilled, (state, action) => {
                state.status = "succeeded";

                state.chats = action.payload;
            })

            .addCase(getChats.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.payload;
            })
            //----deleting messages----
            .addCase(deleteMsg.fulfilled, (state, action) => {
                    state.status = "succeeded";

                // Remove the deleted post from Redux state
                state.chats = state.chats.filter(
                (post) => post._id !== action.payload._id
            );
            })
            .addCase(deleteMsg.rejected, (state, action) => {
            state.status = "failed";
            state.error = action.error.message;
            });



 },
});

export default ChatSlice.reducer;
