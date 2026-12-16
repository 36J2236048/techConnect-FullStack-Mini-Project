
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
    teams: [],
    isLoading: false,
    isSuccess: false,
    isError: false,
    selectedTeam: null,
};
//----------------------------------------------------
export const registerTeam = createAsyncThunk(
    "teams/registerTeam",
    async (TeamsData) => {
        const response = await axios.post(
            "https://techconnect-fullstack-mini-project.onrender.com/registerTeam",
            TeamsData
        );

        return response.data.team;
    }
);
//---------------GET Request--------------------------
export const getTeams = createAsyncThunk(
    "teams/getTeams",
    async () => {
        const response = await axios.get("https://techconnect-fullstack-mini-project.onrender.com/getTeams");
        return response.data.teams;
    }
);
//----------------------------------------------------
//---------------GET Request for team details--------------------------
export const getTeamById = createAsyncThunk(
    "teams/getTeamById",
    async (id) => {
        const response = await axios.get(
            `https://techconnect-fullstack-mini-project.onrender.com/getTeam/${id}`
        );

        return response.data.team;
    }
);
//----------member------------------------------------------
export const joinTeam = createAsyncThunk(
    "teams/joinTeam",
    async ({ teamId, userId }, { rejectWithValue }) => {
        try {
            const response = await axios.put(
                `https://techconnect-fullstack-mini-project.onrender.com/joinTeam/${teamId}`,
                { userId: userId }
            );

            return response.data.team;

        } catch (error) {
    return rejectWithValue(error.response?.data);
}
    }
);

//----------------update team submission-----------
export const updateTeamSubmission = createAsyncThunk(
    "teams/updateTeamSubmission",
    async ({ teamId, submissionData }) => {

        const response = await axios.put(
            `https://techconnect-fullstack-mini-project.onrender.com/updateTeamSubmission/${teamId}`,
            submissionData
        );

        return response.data.team;
    }
);
//------------------delete project files-----------
export const deleteProjectFile = createAsyncThunk(
    "teams/deleteProjectFile",
    async ({ teamId, filename }) => {
        const userId = localStorage.getItem("userId");
        const response = await axios.put(
            `https://techconnect-fullstack-mini-project.onrender.com/deleteProjectFile/${teamId}`,
            { filename: filename,
                userId:userId
             }
        );

        return response.data.team;
    }
);

//---------------Delete Team by Admin--------------------
export const deleteTeam = createAsyncThunk("teams/deleteTeam", async (teamId) => {
    try {
        const response = await axios.delete(
            `https://techconnect-fullstack-mini-project.onrender.com/deleteTeam/${teamId}`
        );
        return response.data.team; //return the deleted team to Redux
    } catch (error) {
        console.log(error);
    }
});

//--------------------Rate Team by Admin-----------------------
export const rateTeam = createAsyncThunk("teams/rateTeam", async ({ teamId, rating }, {rejectWithValue }) => {
    try {
        const response = await axios.put(
            `https://techconnect-fullstack-mini-project.onrender.com/rateTeam/${teamId}`, { rating }
        );
        return response.data.team;
    } catch (error) {
        return rejectWithValue(error.response?.data || "Failed to rate team");
    }
});

//-----------------------------------------------

export const TeamSlice = createSlice({
    name: "teams",
    initialState,
    reducers: {},

    extraReducers: (builder) => {
        builder
            .addCase(registerTeam.pending, (state) => {
                state.isLoading = true;
                state.isSuccess = false;
                state.isError = false;
            })
            .addCase(registerTeam.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.teams.push(action.payload);
            })
            .addCase(registerTeam.rejected, (state) => {
                state.isLoading = false;
                state.isError = true;
            })
            //---------case for GET-----------------------
            .addCase(getTeams.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(getTeams.fulfilled, (state, action) => {
                state.isLoading = false;
                state.teams = action.payload;
            })
            .addCase(getTeams.rejected, (state) => {
                state.isLoading = false;
                state.isError = true;
            })
            //------------------------------------------------
            .addCase(getTeamById.pending, (state) => {
                state.isLoading = true;
            })

            .addCase(getTeamById.fulfilled, (state, action) => {
                state.isLoading = false;
                state.selectedTeam = action.payload;
            })

            .addCase(getTeamById.rejected, (state) => {
                state.isLoading = false;
                state.isError = true;
            })
            .addCase(joinTeam.fulfilled, (state, action) => {
                state.selectedTeam = action.payload;

                const index = state.teams.findIndex(
                    (team) => team._id === action.payload._id
                );

                if (index !== -1) {
                    state.teams[index] = action.payload;
                }
            })
            //-------------------update team submission-------
            .addCase(updateTeamSubmission.pending, (state) => {
            state.isLoading = true;
            state.isError = false;
            })
            .addCase(updateTeamSubmission.fulfilled, (state, action) => {
            state.isLoading = false;
            state.selectedTeam = action.payload;

            const index = state.teams.findIndex(
                (team) => team._id === action.payload._id
            );

            if (index !== -1) {
                state.teams[index] = action.payload;
            }
            })
            .addCase(updateTeamSubmission.rejected, (state) => {
            state.isLoading = false;
            state.isError = true;
        })
//-----------------delete project files------------------------------
        .addCase(deleteProjectFile.fulfilled, (state, action) => {
        state.selectedTeam = action.payload;

        const index = state.teams.findIndex(
            (team) => team._id === action.payload._id
        );

        if (index !== -1) {
            state.teams[index] = action.payload;
        }
    })

    //Delete Team by Admin
    .addCase(deleteTeam.fulfilled, (state, action) => {
        state.status = "succeeded";
        //Filter out the deleted team from state
        state.teams = state.teams.filter(
            (team) => team._id !== action.payload._id
        );
    })
    .addCase(deleteTeam.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
    })

    //-----------------Rate Team by Admin----------------------
    .addCase(rateTeam.fulfilled, (state, action) => {
        state.selectedTeam = action.payload;

        const index = state.teams.findIndex(
            (team) => team._id === action.payload._id
        );
        if (index !== -1) {
            state.teams[index] = action.payload;
        }
    })

   },
    
});
//--------------------------------------------------------------------
export default TeamSlice.reducer;
