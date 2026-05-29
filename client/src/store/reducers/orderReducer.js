import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

const api = 'https://ecommerce.yeniseycloud.com/api'

const getConfig = getState => {
  const token = getState().auth.token

  return {
    headers: {
      Authorization: `Bearer ${token}`
    }
  }
}

export const place_order = createAsyncThunk(
  'order/place_order',
  async (
    { products, shipping_fee, shippingInfo, userId, items, navigate },
    { getState, rejectWithValue, fulfillWithValue }
  ) => {
    try {
      const config = getConfig(getState)

      const formattedProducts = products.map(productGroup => ({
        sellerId: productGroup.sellerId,
        products: productGroup.products.map(product => ({
          productId: product.productInfo?._id || product.productId,
          quantity: product.quantity,
          color: product.color,
          size: product.size
        }))
      }))

      const { data } = await axios.post(
        `${api}/home/order/place-order`,
        {
          products: formattedProducts,
          shipping_fee,
          shippingInfo,
          userId,
          items
        },
        config
      )

      localStorage.removeItem('orderId')

      navigate('/dashboard/my-orders')

      return fulfillWithValue(data)
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || err.message || 'Failed to place order'
      )
    }
  }
)

export const get_orders = createAsyncThunk(
  'order/get_orders',
  async ({ customerId, status }, { rejectWithValue, fulfillWithValue, getState }) => {
    try {
      const config = getConfig(getState)

      const { data } = await axios.get(
        `${api}/home/customer/get-orders/${customerId}/${status}`,
        config
      )

      return fulfillWithValue(data)
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || err.message || 'Failed to fetch orders'
      )
    }
  }
)

export const get_order = createAsyncThunk(
  'order/get_order',
  async (orderId, { rejectWithValue, fulfillWithValue, getState }) => {
    try {
      const config = getConfig(getState)

      const { data } = await axios.get(
        `${api}/home/customer/get-order/${orderId}`,
        config
      )

      return fulfillWithValue(data)
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || err.message || 'Failed to fetch order'
      )
    }
  }
)

const orderSlice = createSlice({
  name: 'order',
  initialState: {
    myOrders: [],
    myOrder: {},
    isLoading: false,
    error: null,
    errorMessage: '',
    successMessage: ''
  },
  reducers: {
    messageClear: state => {
      state.errorMessage = ''
      state.successMessage = ''
      state.error = null
    }
  },
  extraReducers: builder => {
    builder
      .addCase(place_order.pending, state => {
        state.isLoading = true
        state.error = null
        state.errorMessage = ''
        state.successMessage = ''
      })
      .addCase(place_order.fulfilled, (state, { payload }) => {
        state.isLoading = false
        state.successMessage = payload.message || 'Cash order placed successfully'
        state.error = null
      })
      .addCase(place_order.rejected, (state, { payload }) => {
        state.isLoading = false
        state.error = payload
        state.errorMessage = payload
        state.successMessage = ''
      })

      .addCase(get_orders.pending, state => {
        state.isLoading = true
        state.error = null
        state.errorMessage = ''
      })
      .addCase(get_orders.fulfilled, (state, { payload }) => {
        state.isLoading = false
        state.myOrders = payload.orders || []
        state.error = null
      })
      .addCase(get_orders.rejected, (state, { payload }) => {
        state.isLoading = false
        state.error = payload
        state.errorMessage = payload
      })

      .addCase(get_order.pending, state => {
        state.isLoading = true
        state.error = null
        state.errorMessage = ''
      })
      .addCase(get_order.fulfilled, (state, { payload }) => {
        state.isLoading = false
        state.myOrder = payload.order || {}
        state.error = null
      })
      .addCase(get_order.rejected, (state, { payload }) => {
        state.isLoading = false
        state.error = payload
        state.errorMessage = payload
      })
  }
})

export const { messageClear } = orderSlice.actions
export default orderSlice.reducer