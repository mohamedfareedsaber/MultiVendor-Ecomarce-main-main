import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'
import { api_url } from '../../utils/utils'

export const add_product = createAsyncThunk(
    'product/add_product',
    async (product, { rejectWithValue, fulfillWithValue, getState }) => {
        const token = getState().auth.token
        const config = {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }
        try {
            const { data } = await axios.post(`${api_url}/api/product-add`, product, config)
            return fulfillWithValue(data)
        } catch (error) {
            return rejectWithValue(error.response.data)
        }
    }
)

export const update_product = createAsyncThunk(
    'product/update_product',
    async (formData, { rejectWithValue, getState }) => {
        const token = getState().auth.token
        const config = {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'multipart/form-data'
            }
        }
        try {
            const response = await axios.put(
                `${api_url}/api/product-update`,
                formData,
                config
            )
            return response.data
        } catch (err) {
            return rejectWithValue(
                err.response?.data?.message ||
                err.message ||
                'Product update failed'
            )
        }
    }
)

export const product_image_update = createAsyncThunk(
    'product/product_image_update',
    async ({ oldImage, newImage, productId }, { rejectWithValue, fulfillWithValue, getState }) => {
        const token = getState().auth.token
        const config = {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }
        try {
            const formData = new FormData()
            formData.append('oldImage', oldImage)
            formData.append('newImage', newImage)
            formData.append('productId', productId)
            const { data } = await axios.post(`${api_url}/api/product-image-update`, formData, config)
            return fulfillWithValue(data)
        } catch (error) {
            return rejectWithValue(error.response.data)
        }
    }
)

export const get_products = createAsyncThunk(
    'product/get_products',
    async ({ parPage, page, searchValue, category, brand }, { rejectWithValue, fulfillWithValue, getState }) => {
        const token = getState().auth.token;
        const config = {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        };
        try {
            let queryParams = `page=${page}&&searchValue=${searchValue}&&parPage=${parPage}`;

            if (category) {
                queryParams += `&&category=${category}`;
            }
            if (brand) {
                queryParams += `&&brand=${brand}`;
            }

            const { data } = await axios.get(`${api_url}/api/products-get?${queryParams}`, config);
            return fulfillWithValue(data);
        } catch (error) {
            return rejectWithValue(error.response.data);
        }
    }
);

export const get_discount_products = createAsyncThunk(
    'product/get_discount_products',
    async ({ parPage, page, searchValue }, { rejectWithValue, fulfillWithValue, getState }) => {
        const token = getState().auth.token

        const config = {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }

        try {
            const { data } = await axios.get(
                `${api_url}/api/discount-products-get?page=${page}&&searchValue=${searchValue}&&parPage=${parPage}`,
                config
            )

            return fulfillWithValue(data)
        } catch (error) {
            return rejectWithValue(error.response.data)
        }
    }
)

export const get_product = createAsyncThunk(
    'product/get_product',
    async (productId, { rejectWithValue, fulfillWithValue, getState }) => {
        const token = getState().auth.token
        const config = {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }
        try {
            const { data } = await axios.get(`${api_url}/api/product-get/${productId}`, config)
            return fulfillWithValue(data)
        } catch (error) {
            return rejectWithValue(error.response.data)
        }
    }
)

export const productReducer = createSlice({
    name: 'product',
    initialState: {
        successMessage: '',
        errorMessage: '',
        loader: false,
        products: [],
        product: null,
        totalProduct: 0,
        discountProducts: [],
        totalDiscountProduct: 0
    },
    reducers: {
        messageClear: (state) => {
            state.errorMessage = ""
            state.successMessage = ""
        }
    },
    extraReducers: (builder) => {
        builder
            // Add Product
            .addCase(add_product.pending, (state) => {
                state.loader = true
                state.errorMessage = ''
                state.successMessage = ''
            })
            .addCase(add_product.rejected, (state, { payload }) => {
                state.loader = false
                state.errorMessage = payload?.error || 'Failed to add product'
            })
            .addCase(add_product.fulfilled, (state, { payload }) => {
                state.loader = false
                state.successMessage = payload.message
            })
            // Get Products
            .addCase(get_products.fulfilled, (state, { payload }) => {
                state.totalProduct = payload.totalProduct
                state.products = payload.products
            })
            // Get Single Product
            .addCase(get_product.fulfilled, (state, { payload }) => {
                state.product = payload.product
            })
            // Update Product
            .addCase(update_product.pending, (state) => {
                state.loader = true
                state.errorMessage = ''
                state.successMessage = ''
            })
            .addCase(update_product.rejected, (state, { payload }) => {
                state.loader = false
                state.errorMessage = payload || 'Failed to update product'
            })
            .addCase(update_product.fulfilled, (state, { payload }) => {
                state.loader = false
                state.product = payload.product
                state.successMessage = payload.message
            })
            // Product Image Update
            .addCase(product_image_update.fulfilled, (state, { payload }) => {
                state.product = payload.product
                state.successMessage = payload.message
            })
            // Get Discount Products
            .addCase(get_discount_products.pending, (state) => {
                state.loader = true
            })
            .addCase(get_discount_products.rejected, (state, { payload }) => {
                state.loader = false
                state.errorMessage = payload?.error || 'Failed to get discount products'
            })
            .addCase(get_discount_products.fulfilled, (state, { payload }) => {
                state.loader = false
                state.totalDiscountProduct = payload.totalProduct
                state.discountProducts = payload.products
            })
    }
})

export const { messageClear } = productReducer.actions
export default productReducer.reducer