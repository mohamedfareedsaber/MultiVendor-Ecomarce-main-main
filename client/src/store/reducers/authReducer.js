import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import jwt from 'jwt-decode'
import axios from 'axios'

const api = "https://ecommerce.yeniseycloud.com/api"

// Helper function to handle common error patterns and return a structured payload
const getErrorMessage = (error) => {
    if (error.response && error.response.data && error.response.data.error) {
        // Backend sent an error message in error.response.data.error
        return error.response.data.error;
    } else if (error.response && error.response.data && error.response.data.message) {
        // Backend sent a generic message in error.response.data.message
        return error.response.data.message;
    } else if (error.message) {
        // Axios error message (e.g., "Network Error", "Request failed with status code 404")
        return error.message;
    } else {
        // Fallback for any other unexpected error
        return 'An unknown error occurred.';
    }
};


export const customer_register = createAsyncThunk(
    'auth/customer_register',
    async (info, { rejectWithValue, fulfillWithValue }) => {
        try {
            const { data } = await axios.post(`${api}/customer/customer-register`, info)
            localStorage.setItem('customerToken', data.token)
            return fulfillWithValue(data)
        } catch (error) {
            // Log the error for debugging
            console.error("customer_register error:", error);
            // Always return a structured object with an 'error' property
            return rejectWithValue({ error: getErrorMessage(error) });
        }
    }
)

export const customer_login = createAsyncThunk(
    'auth/customer_login',
    async (info, { rejectWithValue, fulfillWithValue }) => {
        try {
            const { data } = await axios.post(`${api}/customer/customer-login`, info)
            localStorage.setItem('customerToken', data.token)
            return fulfillWithValue(data)
        } catch (error) {
            // Log the error for debugging
            console.error("customer_login error:", error);
            // Always return a structured object with an 'error' property
            return rejectWithValue({ error: getErrorMessage(error) });
        }
    }
)


const decodeToken = (token) => {
    if (token) {
        try {
            const userInfo = jwt(token)
            return userInfo
        } catch (error) {
            console.error("Error decoding token:", error);
            // Handle invalid token scenario, e.g., clear token from storage
            localStorage.removeItem('customerToken');
            return '';
        }
    } else {
        return ''
    }
}

export const authReducer = createSlice({
    name: 'auth',
    initialState: {
        loader: false,
        userInfo: decodeToken(localStorage.getItem('customerToken')),
        errorMessage: '',
        successMessage: ''
    },
    reducers: {
        messageClear: (state, _) => {
            state.errorMessage = ''
            state.successMessage = ''
        },
        user_reset: (state, _) => {
            state.userInfo = ""
            localStorage.removeItem('customerToken'); // Also remove token on reset
        }
    },
  extraReducers: (builder) => {
    builder
        .addCase(customer_register.pending, (state) => {
            state.loader = true;
            state.errorMessage = '';
            state.successMessage = '';
        })
        .addCase(customer_register.rejected, (state, { payload }) => {
            // Safely access payload.error. payload itself should now always be an object due to rejectWithValue change
            state.errorMessage = payload?.error || 'Registration failed due to an unknown reason.';
            state.loader = false;
        })
        .addCase(customer_register.fulfilled, (state, { payload }) => {
            const userInfo = decodeToken(payload.token);
            state.successMessage = payload.message;
            state.loader = false;
            state.userInfo = userInfo;
        })
        .addCase(customer_login.pending, (state) => {
            state.loader = true;
            state.errorMessage = '';
            state.successMessage = '';
        })
        .addCase(customer_login.rejected, (state, { payload }) => {
            // Safely access payload.error. payload itself should now always be an object due to rejectWithValue change
            state.errorMessage = payload?.error || 'Login failed due to an unknown reason.';
            state.loader = false;
        })
        .addCase(customer_login.fulfilled, (state, { payload }) => {
            const userInfo = decodeToken(payload.token);
            state.successMessage = payload.message;
            state.loader = false;
            state.userInfo = userInfo;
        });
}
})

export const { messageClear, user_reset } = authReducer.actions
export default authReducer.reducer