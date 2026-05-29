import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'
import { api_url } from '../../utils/utils'

const defaultChartData = {
  orders: Array(12).fill(0),
  revenue: Array(12).fill(0),
  sales: Array(12).fill(0)
}

const getConfig = getState => {
  const token = getState().auth.token

  return {
    headers: {
      Authorization: `Bearer ${token}`
    }
  }
}

export const get_seller_dashboard_index_data = createAsyncThunk(
  'dashboardIndex/get_seller_dashboard_index_data',
  async (_, { rejectWithValue, fulfillWithValue, getState }) => {
    try {
      const config = getConfig(getState)

      const { data } = await axios.get(
        `${api_url}/api/seller/get-dashboard-index-data`,
        config
      )

      return fulfillWithValue(data)
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message || 'Failed to load seller dashboard' }
      )
    }
  }
)

export const get_admin_dashboard_index_data = createAsyncThunk(
  'dashboardIndex/get_admin_dashboard_index_data',
  async (_, { rejectWithValue, fulfillWithValue, getState }) => {
    try {
      const config = getConfig(getState)

      const { data } = await axios.get(
        `${api_url}/api/admin/get-dashboard-index-data`,
        config
      )

      return fulfillWithValue(data)
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message || 'Failed to load admin dashboard' }
      )
    }
  }
)

export const dashboardIndexReducer = createSlice({
  name: 'dashboardIndex',
  initialState: {
    totalSale: 0,
    totalOrder: 0,
    totalProduct: 0,
    totalPendingOrder: 0,
    totalSeller: 0,
    recentOrders: [],
    recentMessage: [],
    chartData: defaultChartData,
    loader: false,
    errorMessage: '',
    successMessage: ''
  },
  reducers: {
    messageClear: state => {
      state.errorMessage = ''
      state.successMessage = ''
    }
  },
  extraReducers: builder => {
    builder
      .addCase(get_seller_dashboard_index_data.pending, state => {
        state.loader = true
      })
      .addCase(get_seller_dashboard_index_data.fulfilled, (state, { payload }) => {
        state.loader = false
        state.totalSale = payload.totalSale || 0
        state.totalOrder = payload.totalOrder || 0
        state.totalProduct = payload.totalProduct || 0
        state.totalPendingOrder = payload.totalPendingOrder || 0
        state.recentOrders = payload.recentOrders || []
        state.recentMessage = payload.recentMessage || payload.messages || []
        state.chartData = payload.chartData || defaultChartData
      })
      .addCase(get_seller_dashboard_index_data.rejected, (state, { payload }) => {
        state.loader = false
        state.errorMessage = payload?.message || payload
      })

      .addCase(get_admin_dashboard_index_data.pending, state => {
        state.loader = true
      })
      .addCase(get_admin_dashboard_index_data.fulfilled, (state, { payload }) => {
        state.loader = false
        state.totalSale = payload.totalSale || 0
        state.totalOrder = payload.totalOrder || 0
        state.totalProduct = payload.totalProduct || 0
        state.totalSeller = payload.totalSeller || 0
        state.recentOrders = payload.recentOrders || []
        state.recentMessage = payload.recentMessage || payload.messages || []
        state.chartData = payload.chartData || defaultChartData
      })
      .addCase(get_admin_dashboard_index_data.rejected, (state, { payload }) => {
        state.loader = false
        state.errorMessage = payload?.message || payload
      })
  }
})

export const { messageClear } = dashboardIndexReducer.actions
export default dashboardIndexReducer.reducer