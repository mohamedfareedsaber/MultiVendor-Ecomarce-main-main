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

export const get_dashboard_index_data = createAsyncThunk(
  'dashboard/get_dashboard_index_data',
  async (userId, { rejectWithValue, fulfillWithValue, getState }) => {
    try {
      const config = getConfig(getState)

      const { data } = await axios.get(
        `${api}/home/customer/get-dashboard-data/${userId}`,
        config
      )

      return fulfillWithValue(data)
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: 'Failed to load dashboard data' }
      )
    }
  }
)

export const dashboardReducer = createSlice({
  name: 'dashboard',
  initialState: {
    recentOrders: [],
    errorMessage: '',
    successMessage: '',
    totalOrder: 0,
    pendingOrder: 0,
    cancelledOrder: 0,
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
      .addCase(get_dashboard_index_data.pending, state => {
        state.isLoading = true
        state.errorMessage = ''
      })
      .addCase(get_dashboard_index_data.fulfilled, (state, { payload }) => {
        state.isLoading = false
        state.totalOrder = payload.totalOrder || 0
        state.pendingOrder = payload.pendingOrder || 0
        state.cancelledOrder = payload.cancelledOrder || 0
        state.recentOrders = payload.recentOrders || []
      })
      .addCase(get_dashboard_index_data.rejected, (state, { payload }) => {
        state.isLoading = false
        state.errorMessage = payload?.message || payload
      })
  }
})

export const { messageClear } = dashboardReducer.actions
export default dashboardReducer.reducer