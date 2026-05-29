import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'
import { api_url } from '../../utils/utils' // Ensure this path is correct

// Async thunk for adding a category
export const categoryAdd = createAsyncThunk(
    'category/categoryAdd',
    async ({ name, image }, { rejectWithValue, fulfillWithValue, getState }) => {
        const token = getState().auth.token
        const config = {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }
        try {
            const formData = new FormData()
            formData.append('name', name)
            formData.append('image', image)
            const { data } = await axios.post(`${api_url}/api/category-add`, formData, config)
            return fulfillWithValue(data)
        } catch (error) {
            return rejectWithValue(error.response?.data || { error: 'An unknown error occurred' })
        }
    }
)

// Async thunk for getting categories (with pagination & search)
export const get_category = createAsyncThunk(
    'category/get_category',
    async ({ parPage, page, searchValue }, { rejectWithValue, fulfillWithValue, getState }) => {
        const token = getState().auth.token
        const config = {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }
        try {
            const { data } = await axios.get(
                `${api_url}/api/category-get?page=${page}&&searchValue=${searchValue}&&parPage=${parPage}`,
                config
            )
            return fulfillWithValue(data)
        } catch (error) {
            return rejectWithValue(error.response?.data || { error: 'An unknown error occurred' })
        }
    }
)

// ✅ Async thunk for getting ALL categories (no pagination)
export const get_all_category = createAsyncThunk(
    'category/get_all_category',
    async (_, { rejectWithValue, fulfillWithValue, getState }) => {
        const token = getState().auth.token
        const config = {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }
        try {
            const { data } = await axios.get(`${api_url}/api/get-all-category`, config)
            return fulfillWithValue(data)
        } catch (error) {
            return rejectWithValue(error.response?.data || { error: 'An unknown error occurred' })
        }
    }
)

export const categoryReducer = createSlice({
    name: 'category',
    initialState: {
        successMessage: '',
        errorMessage: '',
        loader: false,
        categories: [],
        totalCategory: 0
    },
    reducers: {
        messageClear: (state) => {
            state.errorMessage = ''
            state.successMessage = ''
        }
    },
    extraReducers: (builder) => {
        builder
            // --- Handlers for categoryAdd ---
            .addCase(categoryAdd.pending, (state) => {
                state.loader = true
                state.errorMessage = ''
                state.successMessage = ''
            })
            .addCase(categoryAdd.rejected, (state, { payload }) => {
                state.loader = false
                state.errorMessage = payload.error
            })
            .addCase(categoryAdd.fulfilled, (state, { payload }) => {
                state.loader = false
                state.successMessage = payload.message
                state.categories = [...state.categories, payload.category]
                state.totalCategory += 1
            })
            // --- Handlers for get_category (pagination) ---
            .addCase(get_category.pending, (state) => {
                state.loader = true
                state.errorMessage = ''
            })
            .addCase(get_category.rejected, (state, { payload }) => {
                state.loader = false
                state.errorMessage = payload.error
                state.categories = []
                state.totalCategory = 0
            })
            .addCase(get_category.fulfilled, (state, { payload }) => {
                state.loader = false
                state.categories = payload.categorys
                state.totalCategory = payload.totalCategory
                state.errorMessage = ''
            })
            // --- Handlers for get_all_category ---
            .addCase(get_all_category.pending, (state) => {
                state.loader = true
                state.errorMessage = ''
            })
            .addCase(get_all_category.rejected, (state, { payload }) => {
                state.loader = false
                state.errorMessage = payload.error
            })
          .addCase(get_all_category.fulfilled, (state, { payload }) => {
    state.loader = false
    const cats = payload.category || payload.categories || []
    state.categories = cats
    state.totalCategory = cats.length
    state.errorMessage = ''
})

    }
})

export const { messageClear } = categoryReducer.actions
export default categoryReducer.reducer
