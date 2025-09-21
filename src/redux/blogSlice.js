import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import blogServices from "../appwrite/blogServices";

export const createUserBlog = createAsyncThunk(
    "blog/createUserBlog",
    async({blogId, title, content, slug, coverImageId, state, userId}, thunkAPI) => {
        try {
            return await blogServices.createBlog({blogId: slug, title, content, slug, coverImageId, state, userId});
        } catch(error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

export const updateUserBlog = createAsyncThunk(
    "blog/updateUserBlog",
    async({blogId, title, content, slug, coverImageId, state, userId}, thunkAPI) => {
        console.log("hello")
        try {
            return await blogServices.updateBlog(blogId, {title, content, slug, coverImageId, state, userId});
        } catch(error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

export const deleteUserBlog = createAsyncThunk(
    "blog/deleteUserBlog",
    async(slug, thunkAPI) => {
        try {
            return await blogServices.deleteBlog(slug);
        } catch(error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

export const getUserBlog = createAsyncThunk(
    "blog/getUserBlog",
    async(slug, thunkAPI) => {
        try {
            return await blogServices.getBlog(slug);
        } catch(error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

export const getAllUserBlogs = createAsyncThunk(
    "blog/getAllUserBlogs",
    async(_, thunkAPI) => {
        try {
            return await blogServices.getAllBlogs();
        } catch(error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

export const uploadUserBlogImage = createAsyncThunk(
    "blog/uploadUserBlogImage",
    async(file, thunkAPI) => {
        try {
            return await blogServices.uploadBlogImage(file);
        } catch(error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
); 

export const deleteUserBlogImage = createAsyncThunk(
    "blog/deleteUserBlogImage",
    async(fileId, thunkAPI) => {
        try {
            return await blogServices.deleteBlogImage(fileId);
        } catch(error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

const initialState = {
    isLoading : false,
    error : null,
    blogs : [],
    singleBlog : null,
    uploadedFile : null
}

const blogSlice = createSlice({
    name: "blog",
    initialState: initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(createUserBlog.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(createUserBlog.fulfilled, (state, action) => {
                state.isLoading = false;
                state.singleBlog = action.payload;
                state.blogs.unshift(action.payload);
            })
            .addCase(createUserBlog.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })
        builder
            .addCase(updateUserBlog.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(updateUserBlog.fulfilled, (state, action) => {
                state.isLoading = false;
                state.singleBlog = action.payload;
                state.blogs = state.blogs.map((blog) => {
                    blog.$id === action.payload.$id ? action.payload : blog
                });
            })
            .addCase(updateUserBlog.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })
        builder
            .addCase(deleteUserBlog.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(deleteUserBlog.fulfilled, (state, action) => {
                state.isLoading = false;
                state.blogs = state.blogs.filter((blog) => blog.$id !== action.$id)
            })
            .addCase(deleteUserBlog.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })
        builder
            .addCase(getUserBlog.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(getUserBlog.fulfilled, (state, action) => {
                state.isLoading = false;
                state.singleBlog = action.payload;
            })
            .addCase(getUserBlog.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })
        builder
            .addCase(getAllUserBlogs.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(getAllUserBlogs.fulfilled, (state, action) => {
                state.isLoading = false;
                state.blogs = action.payload.documents;
            })
            .addCase(getAllUserBlogs.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })
        builder 
            .addCase(uploadUserBlogImage.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(uploadUserBlogImage.fulfilled, (state, action) => {
                state.isLoading = false;
                state.uploadedFile = action.payload;
            })
            .addCase(uploadUserBlogImage.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })
        builder 
            .addCase(deleteUserBlogImage.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(deleteUserBlogImage.fulfilled, (state) => {
                state.isLoading = false;
                state.uploadedFile = null;
            })
            .addCase(deleteUserBlogImage.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })
    }
});

export const { fileVIew } = blogSlice.actions;
export default blogSlice.reducer;