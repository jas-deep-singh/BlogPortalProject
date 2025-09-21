import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import profileServices from "../appwrite/profileServices";

export const createUserProfile = createAsyncThunk(
    "profile/createUserProfile",
    async({username, bio, profilePicId, userId}, thunkAPI) => {
        try {
            return await profileServices.createUserProfile({username, bio, profilePicId, userId});
        } catch(error) {
            thunkAPI.rejectWithValue(error.message);
        }
    }
);

export const getCurrentUserProfile = createAsyncThunk(
    "profile/getUserProfile",
    async(userId, thunkAPI) => {
        try {
            return await profileServices.getUserProfile(userId);
        } catch(error) {
            thunkAPI.rejectWithValue(error.message);
        }
    }
);

export const updateUserProfile = createAsyncThunk(
    "profile/updateUserProfile",
    async({userId, username, bio, profilePicId}, thunkAPI) => {
        try {
            return await profileServices.updateUserProfile(userId, {username, bio, profilePicId});
        } catch(error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

export const uploadUserProfilePic = createAsyncThunk(
    "profile/uploadUserProfilePic",
    async(file, thunkAPI) => {
        try {
            return await profileServices.updateProfileImage(file);
        } catch(error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

export const deleteUserProfilePic = createAsyncThunk(
    "profile/deleteUserProfilePic",
    async(fileId, thunkAPI) => {
        try {
            return await profileServices.deleteProfileImage(fileId);
        } catch(error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
)

const initialState = {
    isLoading : false,
    updating : false,
    error : null,
    userProfile : null,
    uploadedFile: null
}

const userSlice = createSlice({
    name: "profile",
    initialState: initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(updateUserProfile.pending, (state) => {
                state.updating = true;
                state.error = null;
            })
            .addCase(updateUserProfile.fulfilled, (state, action) => {
                state.updating = false;
                state.userProfile = action.payload;
            })
            .addCase(updateUserProfile.rejected, (state, action) => {
                state.updating = false;
                state.error = action.payload;
            })
        builder
            .addCase(getCurrentUserProfile.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(getCurrentUserProfile.fulfilled, (state, action) => {
                state.isLoading = false;
                state.userProfile = action.payload;
            })
            .addCase(getCurrentUserProfile.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })
        builder
            .addCase(uploadUserProfilePic.pending, (state) => {
                state.updating = true;
                state.error = null;
            })
            .addCase(uploadUserProfilePic.fulfilled, (state, action) => {
                state.updating = false;
                state.uploadedFile = action.payload;
            })
            .addCase(uploadUserProfilePic.rejected, (state, action) => {
                state.updating = false;
                state.error = action.payload;
            })
        builder 
            .addCase(deleteUserProfilePic.pending, (state) => {
                state.updating = true;
                state.error = null;
            })
            .addCase(deleteUserProfilePic.fulfilled, (state) => {
                state.updating = false;
                state.uploadedFile = null;
            })
            .addCase(deleteUserProfilePic.rejected, (state, action) => {
                state.updating = false;
                state.error = action.payload;
            })
    }
});

export const { setUserProfile } = userSlice.actions;
export default userSlice.reducer;