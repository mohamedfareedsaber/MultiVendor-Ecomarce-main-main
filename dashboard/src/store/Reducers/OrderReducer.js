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

export const get_admin_orders = createAsyncThunk(
  'order/get_admin_orders',
  async ({ parPage, page, searchValue }, { rejectWithValue, fulfillWithValue, getState }) => {
    try {
      const config = getConfig(getState)

      const { data } = await axios.get(
        `${api_url}/api/admin/orders?page=${page}&searchValue=${searchValue || ''}&parPage=${parPage}`,
        config
      )

      return fulfillWithValue(data)
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message || 'Failed to get admin orders' }
      )
    }
  }
)

export const get_seller_orders = createAsyncThunk(
  'order/get_seller_orders',
  async ({ parPage, page, searchValue, sellerId }, { rejectWithValue, fulfillWithValue, getState }) => {
    try {
      const config = getConfig(getState)

      const { data } = await axios.get(
        `${api_url}/api/seller/orders/${sellerId}?page=${page}&searchValue=${searchValue || ''}&parPage=${parPage}`,
        config
      )

      return fulfillWithValue(data)
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message || 'Failed to get seller orders' }
      )
    }
  }
)

export const get_admin_order = createAsyncThunk(
  'order/get_admin_order',
  async (orderId, { rejectWithValue, fulfillWithValue, getState }) => {
    try {
      const config = getConfig(getState)

      const { data } = await axios.get(
        `${api_url}/api/admin/order/${orderId}`,
        config
      )

      return fulfillWithValue(data)
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message || 'Failed to get admin order' }
      )
    }
  }
)

export const get_seller_order = createAsyncThunk(
  'order/get_seller_order',
  async (orderId, { rejectWithValue, fulfillWithValue, getState }) => {
    try {
      const config = getConfig(getState)

      const { data } = await axios.get(
        `${api_url}/api/seller/order/${orderId}`,
        config
      )

      return fulfillWithValue(data)
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message || 'Failed to get seller order' }
      )
    }
  }
)

export const admin_order_status_update = createAsyncThunk(
  'order/admin_order_status_update',
  async ({ orderId, info }, { rejectWithValue, fulfillWithValue, getState }) => {
    try {
      const config = getConfig(getState)

      const { data } = await axios.put(
        `${api_url}/api/admin/order-status/update/${orderId}`,
        info,
        config
      )

      return fulfillWithValue(data)
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message || 'Failed to update admin order status' }
      )
    }
  }
)

export const admin_payment_paid = createAsyncThunk(
  'order/admin_payment_paid',
  async (orderId, { rejectWithValue, fulfillWithValue, getState }) => {
    try {
      const config = getConfig(getState)

      const { data } = await axios.put(
        `${api_url}/api/admin/order-payment/paid/${orderId}`,
        {},
        config
      )

      return fulfillWithValue(data)
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message || 'Failed to confirm cash payment' }
      )
    }
  }
)

export const seller_order_status_update = createAsyncThunk(
  'order/seller_order_status_update',
  async ({ orderId, status }, { rejectWithValue, fulfillWithValue, getState }) => {
    try {
      const config = getConfig(getState)

      const { data } = await axios.put(
        `${api_url}/api/seller/order-status/update/${orderId}`,
        { status },
        config
      )

      return fulfillWithValue(data)
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message || 'Failed to update seller order status' }
      )
    }
  }
)

export const OrderReducer = createSlice({
  name: 'order',
  initialState: {
    successMessage: '',
    errorMessage: '',
    totalOrder: 0,
    order: {},
    myOrders: [],
    isLoading: false
  },
  reducers: {
    messageClear: state => {
      state.errorMessage = ''
      state.successMessage = ''
    }
  },
  extraReducers: builder => {
    builder
      .addCase(get_admin_orders.pending, state => {
        state.isLoading = true
      })
      .addCase(get_admin_orders.fulfilled, (state, { payload }) => {
        state.isLoading = false
        state.myOrders = payload.orders || []
        state.totalOrder = payload.totalOrder || 0
      })
      .addCase(get_admin_orders.rejected, (state, { payload }) => {
        state.isLoading = false
        state.errorMessage = payload?.message || payload
      })

      .addCase(get_seller_orders.pending, state => {
        state.isLoading = true
      })
      .addCase(get_seller_orders.fulfilled, (state, { payload }) => {
        state.isLoading = false
        state.myOrders = payload.orders || []
        state.totalOrder = payload.totalOrder || 0
      })
      .addCase(get_seller_orders.rejected, (state, { payload }) => {
        state.isLoading = false
        state.errorMessage = payload?.message || payload
      })

      .addCase(get_admin_order.pending, state => {
        state.isLoading = true
      })
      .addCase(get_admin_order.fulfilled, (state, { payload }) => {
        state.isLoading = false
        state.order = payload.order || {}
      })
      .addCase(get_admin_order.rejected, (state, { payload }) => {
        state.isLoading = false
        state.errorMessage = payload?.message || payload
      })

      .addCase(get_seller_order.pending, state => {
        state.isLoading = true
      })
      .addCase(get_seller_order.fulfilled, (state, { payload }) => {
        state.isLoading = false
        state.order = payload.order || {}
      })
      .addCase(get_seller_order.rejected, (state, { payload }) => {
        state.isLoading = false
        state.errorMessage = payload?.message || payload
      })

      .addCase(admin_order_status_update.fulfilled, (state, { payload }) => {
        state.successMessage = payload.message
        state.order = payload.order || state.order
      })
      .addCase(admin_order_status_update.rejected, (state, { payload }) => {
        state.errorMessage = payload?.message || payload
      })

      .addCase(admin_payment_paid.fulfilled, (state, { payload }) => {
        state.successMessage = payload.message

        if (state.order?._id) {
          state.order.payment_status = 'paid'
          state.order.payment_method = 'cash'
        }
      })
      .addCase(admin_payment_paid.rejected, (state, { payload }) => {
        state.errorMessage = payload?.message || payload
      })

      .addCase(seller_order_status_update.fulfilled, (state, { payload }) => {
        state.successMessage = payload.message
        state.order = payload.authOrder || state.order
      })
      .addCase(seller_order_status_update.rejected, (state, { payload }) => {
        state.errorMessage = payload?.message || payload
      })
  }
})

export const { messageClear } = OrderReducer.actions
export default OrderReducer.reducer