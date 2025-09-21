import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import authService from '../appwrite/auth'

export const registerUser = createAsyncThunk(
    "auth/registerUser",
    async({email, password, name}, thunkAPI) => {
        try {
            const session = await authService.registerUser({email, password, name});
            if(session) {
                const user = await authService.getCurrentUser();
                return user;
            }
        } catch(error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
)

export const loginUser = createAsyncThunk(
    "auth/loginUser",
    async({email, password}, thunkAPI) => {
        try {
            const session = await authService.login({email, password});
            if(session) {
                const user = await authService.getCurrentUser();
                return user;
            }
            return null;
        } catch(error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

export const logoutUser = createAsyncThunk(
    "auth/logoutUser",
    async(_, thunkAPI) => {
        try {
            await authService.logout();
            return true;
        } catch(error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

export const getCurrentUser = createAsyncThunk(
    "auth/getCurrentUser",
    async(_,thunkAPI) => {
        try {
            const user = await authService.getCurrentUser();
            return user;
        } catch(error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

export const updateUserEmail = createAsyncThunk(
    "auth/updateUserEmail",
    async({email, password}, thunkAPI) => {
        try {
            await authService.updateEmail({email, password});
            const updatedUser = await authService.getCurrentUser();
            return updatedUser;
        } catch(error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

export const updateUserPassword = createAsyncThunk(
    "auth/updateUserPassword",
    async({newPassword, oldPassword}) => {
        try {
            await authService.updatePassword({newPassword, oldPassword});
            const updatedUser = await authService.getCurrentUser();
            return updatedUser;
        } catch(error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

const initialState = {
    isLoading : false,
    status : false,
    userData : null,
    error : null
};

const authSlice = createSlice({
    name: "auth",
    initialState: initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(registerUser.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(registerUser.fulfilled, (state, action) => {
                state.isLoading = false;
                state.status = true;
                state.userData = action.payload;
            })
            .addCase(registerUser.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })
        builder
            .addCase(loginUser.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.isLoading = false;
                state.status = true;
                state.userData = action.payload;
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })
        builder
            .addCase(logoutUser.fulfilled, (state) => {
                state.isLoading = false;
                state.status = false;
                state.userData = null;
                state.error = null;
            })
            .addCase(logoutUser.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })
        builder 
            .addCase(getCurrentUser.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(getCurrentUser.fulfilled, (state, action) => {
                state.isLoading = false;
                if(action.payload) {
                    state.userData = action.payload;
                    state.status = true;
                }
                else {
                    state.userData = null;
                    state.status = false;
                }
            })
            .addCase(getCurrentUser.rejected, (state, action) => {
                state.isLoading = false;
                state.userData = null;
                state.status = false;
                state.error = action.payload;
            })
        builder
            .addCase(updateUserEmail.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(updateUserEmail.fulfilled, (state, action) => {
                state.isLoading = false;
                state.userData = action.payload;
            })
            .addCase(updateUserEmail.rejected, (state,action) => {
                state.isLoading = false;
                state.error = action.payload;
            })
        builder 
            .addCase(updateUserPassword.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(updateUserPassword.fulfilled, (state) => {
                state.isLoading = false;
                state.userData = action.payload;
            })
            .addCase(updateUserPassword.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })
    }
});

export default authSlice.reducer;