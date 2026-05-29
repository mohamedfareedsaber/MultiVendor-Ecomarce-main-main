import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'
import { api_url } from '../../utils/utils'

const getConfig = getState => {
  const token = getState().auth.token

  return {
    headers: {
      Authorization: `Bearer ${token}`
    }
  }
}

export const get_all_sellers = createAsyncThunk(
  'seller/get_all_sellers',
  async (
    { parPage = 5, page = 1, searchValue = '', status = 'all', payment = 'all' },
    { rejectWithValue, fulfillWithValue, getState }
  ) => {
    try {
      const config = getConfig(getState)

      const { data } = await axios.get(
        `${api_url}/api/sellers/all?page=${page}&parPage=${parPage}&searchValue=${searchValue || ''}&status=${status || 'all'}&payment=${payment || 'all'}`,
        config
      )

      return fulfillWithValue(data)
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message || 'Failed to get sellers' }
      )
    }
  }
)

export const get_seller_request = createAsyncThunk(
  'seller/get_seller_request',
  async ({ parPage, page, searchValue }, { rejectWithValue, fulfillWithValue, getState }) => {
    try {
      const config = getConfig(getState)

      const { data } = await axios.get(
        `${api_url}/api/request-seller-get?page=${page}&searchValue=${searchValue || ''}&parPage=${parPage}`,
        config
      )

      return fulfillWithValue(data)
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message || 'Failed to get seller requests' }
      )
    }
  }
)

export const get_seller = createAsyncThunk(
  'seller/get_seller',
  async (sellerId, { rejectWithValue, fulfillWithValue, getState }) => {
    try {
      const config = getConfig(getState)

      const { data } = await axios.get(
        `${api_url}/api/get-seller/${sellerId}`,
        config
      )

      return fulfillWithValue(data)
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message || 'Failed to get seller' }
      )
    }
  }
)

export const seller_status_update = createAsyncThunk(
  'seller/seller_status_update',
  async (info, { rejectWithValue, fulfillWithValue, getState }) => {
    try {
      const config = getConfig(getState)

      const { data } = await axios.post(
        `${api_url}/api/seller-status-update`,
        info,
        config
      )

      return fulfillWithValue(data)
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message || 'Failed to update seller status' }
      )
    }
  }
)

export const get_active_sellers = createAsyncThunk(
  'seller/get_active_sellers',
  async ({ parPage, page, searchValue }, { rejectWithValue, fulfillWithValue, getState }) => {
    try {
      const config = getConfig(getState)

      const { data } = await axios.get(
        `${api_url}/api/get-sellers?page=${page}&searchValue=${searchValue || ''}&parPage=${parPage}`,
        config
      )

      return fulfillWithValue(data)
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message || 'Failed to get active sellers' }
      )
    }
  }
)

export const get_deactive_sellers = createAsyncThunk(
  'seller/get_deactive_sellers',
  async ({ parPage, page, searchValue }, { rejectWithValue, fulfillWithValue, getState }) => {
    try {
      const config = getConfig(getState)

      const { data } = await axios.get(
        `${api_url}/api/get-deactive-sellers?page=${page}&searchValue=${searchValue || ''}&parPage=${parPage}`,
        config
      )

      return fulfillWithValue(data)
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message || 'Failed to get deactive sellers' }
      )
    }
  }
)

export const sellerReducer = createSlice({
  name: 'seller',
  initialState: {
    successMessage: '',
    errorMessage: '',
    loader: false,
    sellers: [],
    totalSeller: 0,
    totalSellers: 0,
    seller: null
  },
  reducers: {
    messageClear: state => {
      state.errorMessage = ''
      state.successMessage = ''
    }
  },
  extraReducers: builder => {
    builder
      .addCase(get_all_sellers.pending, state => {
        state.loader = true
      })
      .addCase(get_all_sellers.fulfilled, (state, { payload }) => {
        state.loader = false
        state.sellers = payload.sellers || []
        state.totalSeller = payload.totalSeller || 0
        state.totalSellers = payload.totalSeller || 0
      })
      .addCase(get_all_sellers.rejected, (state, { payload }) => {
        state.loader = false
        state.errorMessage = payload?.message || payload
      })

      .addCase(get_seller_request.pending, state => {
        state.loader = true
      })
      .addCase(get_seller_request.fulfilled, (state, { payload }) => {
        state.loader = false
        state.sellers = payload.sellers || []
        state.totalSeller = payload.totalSeller || 0
        state.totalSellers = payload.totalSeller || 0
      })
      .addCase(get_seller_request.rejected, (state, { payload }) => {
        state.loader = false
        state.errorMessage = payload?.message || payload
      })

      .addCase(get_seller.pending, state => {
        state.loader = true
      })
      .addCase(get_seller.fulfilled, (state, { payload }) => {
        state.loader = false
        state.seller = payload.seller || null
      })
      .addCase(get_seller.rejected, (state, { payload }) => {
        state.loader = false
        state.errorMessage = payload?.message || payload
      })

      .addCase(seller_status_update.pending, state => {
        state.loader = true
      })
      .addCase(seller_status_update.fulfilled, (state, { payload }) => {
        state.loader = false
        state.seller = payload.seller || state.seller
        state.successMessage = payload.message
      })
      .addCase(seller_status_update.rejected, (state, { payload }) => {
        state.loader = false
        state.errorMessage = payload?.message || payload
      })

      .addCase(get_active_sellers.pending, state => {
        state.loader = true
      })
      .addCase(get_active_sellers.fulfilled, (state, { payload }) => {
        state.loader = false
        state.sellers = payload.sellers || []
        state.totalSeller = payload.totalSeller || 0
        state.totalSellers = payload.totalSeller || 0
      })
      .addCase(get_active_sellers.rejected, (state, { payload }) => {
        state.loader = false
        state.errorMessage = payload?.message || payload
      })

      .addCase(get_deactive_sellers.pending, state => {
        state.loader = true
      })
      .addCase(get_deactive_sellers.fulfilled, (state, { payload }) => {
        state.loader = false
        state.sellers = payload.sellers || []
        state.totalSeller = payload.totalSeller || 0
        state.totalSellers = payload.totalSeller || 0
      })
      .addCase(get_deactive_sellers.rejected, (state, { payload }) => {
        state.loader = false
        state.errorMessage = payload?.message || payload
      })
  }
})

export const { messageClear } = sellerReducer.actions
export default sellerReducer.reducer