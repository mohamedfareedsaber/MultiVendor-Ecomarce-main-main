import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const api = "https://ecommerce.yeniseycloud.com/api"

// Async Thunks
export const add_to_card = createAsyncThunk(
  'card/add_to_card',
  async (info, { rejectWithValue, fulfillWithValue, getState }) => {
    const token = getState().auth.token;
    try {
      const { data } = await axios.post(
        `${api}/home/product/add-to-card`,
        {
          userId: info.userId,
          quantity: info.quantity,
          productId: info.productId, 
          color: info.color,
          size: info.size
        },
        { headers: { authorization: `Bearer ${token}` } }
      );
      return fulfillWithValue(data);
    } catch (error) {
      return rejectWithValue(error.response?.data || { error: 'Failed to add to cart' });
    }
  }
);

export const get_card_products = createAsyncThunk(
  'card/get_card_products',
  async (userId, { rejectWithValue, fulfillWithValue, getState }) => {
     const token = getState().auth.custmrToken; // Use custmrToken from auth state
    try {
           console.log('Token from state:', token ? 'Exists' : 'Missing');  // Added log
      const { data } = await axios.get(

        `${api}/home/product/get-card-product/${userId}`,
        { headers: { authorization: `Bearer ${token}` } }
      );
         console.log('get_card_products API response:', data);
      return fulfillWithValue(data);
   
    } catch (error) {
     
      return rejectWithValue(error.response?.data || { error: 'Failed to fetch cart' });
    }
  }
);


export const delete_card_product = createAsyncThunk(
  'card/delete_card_product',
  async (cartItemId, { rejectWithValue, fulfillWithValue, getState }) => {
     const token = getState().auth.token;
    // Get userId from the auth state
    const userId = getState().auth.userInfo?.id;

    console.log('Attempting to delete cart item with ID:', cartItemId);
    console.log('Attempting to delete cart item for User ID:', userId); // Added log
    console.log('Token from state:', token ? 'Exists' : 'Missing'); 

    if (!token) {
      return rejectWithValue({ error: 'Authentication required. Please log in.' });
    }
    if (!userId) { // Ensure userId is available before proceeding
        return rejectWithValue({ error: 'User ID is missing. Cannot delete cart item.' });
    }

    try {
      const { data } = await axios.delete(
        // MODIFIED URL: Include userId
        `${api}/home/product/delete-card-product/${userId}/${cartItemId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      console.log('Delete successful, response data:', data);
      return fulfillWithValue({ ...data, cartItemId }); 
    } catch (error) {
      console.error('delete_card_product API error:', error.response?.data || error.message, error);
      return rejectWithValue(error.response?.data?.message || 'Failed to remove item from cart.');
    }
  }
);
export const quantity_inc = createAsyncThunk(
  'card/quantity_inc',
  async (card_id, { rejectWithValue, fulfillWithValue, getState }) => {
    const token = getState().auth.token;
    try {
      const { data } = await axios.put(
        `${api}/home/product/quantity-inc/${card_id}`,
        {},
        { headers: { authorization: `Bearer ${token}` } }
      );
      return fulfillWithValue(data);
    } catch (error) {
      return rejectWithValue(error.response?.data || { error: 'Failed to increase quantity' });
    }
  }
);

export const quantity_dec = createAsyncThunk(
  'card/quantity_dec',
  async (card_id, { rejectWithValue, fulfillWithValue, getState }) => {
    const token = getState().auth.token;
    try {
      const { data } = await axios.put(
        `${api}/home/product/quantity-dec/${card_id}`,
        {},
        { headers: { authorization: `Bearer ${token}` } }
      );
      return fulfillWithValue(data);
    } catch (error) {
      return rejectWithValue(error.response?.data || { error: 'Failed to decrease quantity' });
    }
  }
);

export const add_to_wishlist = createAsyncThunk(
  'wishlist/add_to_wishlist',
  async (info, { rejectWithValue, fulfillWithValue, getState }) => {
    const token = getState().auth.token;
    try {
      const { data } = await axios.post(
        `${api}/home/product/add-to-wishlist`,
        info,
        { headers: { authorization: `Bearer ${token}` } }
      );
      return fulfillWithValue(data);
    } catch (error) {
      return rejectWithValue(error.response?.data || { error: 'Failed to add to wishlist' });
    }
  }
);

export const get_wishlist_products = createAsyncThunk(
  'wishlist/get_wishlist_products',
  async (userId, { rejectWithValue, fulfillWithValue, getState }) => {
    const token = getState().auth.token;
    try {
      const { data } = await axios.get(
        `${api}/home/product/get-wishlist-products/${userId}`,
        { headers: { authorization: `Bearer ${token}` } }
      );
      return fulfillWithValue(data);
    } catch (error) {
      return rejectWithValue(error.response?.data || { error: 'Failed to fetch wishlist' });
    }
  }
);

export const remove_wishlist = createAsyncThunk(
  'wishlist/remove_wishlist',
  async (wishlistId, { rejectWithValue, fulfillWithValue, getState }) => {
    const token = getState().auth.token;
    try {
      const { data } = await axios.delete(
        `${api}/home/product/delete-wishlist-product/${wishlistId}`,
        { headers: { authorization: `Bearer ${token}` } }
      );
      return fulfillWithValue({ ...data, wishlistId });
    } catch (error) {
      return rejectWithValue(error.response?.data || { error: 'Failed to remove from wishlist' });
    }
  }
);

// === Slice ===
const cardSlice = createSlice({
  name: 'card',
  initialState: {
    card_products: [],
    card_product_count: 0,
    buy_product_item: 0,
    wishlist_count: 0,
    wishlist: [],
    price: 0,
    errorMessage: '',
    successMessage: '',
    shipping_fee: 0,
    outofstock_products: []
  },
  reducers: {
    messageClear: (state) => {
      state.errorMessage = '';
      state.successMessage = '';
    },
    reset_count: (state) => {
      state.card_product_count = 0;
      state.wishlist_count = 0;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(add_to_card.fulfilled, (state, { payload }) => {
        state.successMessage = payload.message;
        state.card_product_count += 1;
      })
      .addCase(add_to_card.rejected, (state, { payload }) => {
        state.errorMessage = payload.error;
      })
      .addCase(get_card_products.fulfilled, (state, { payload }) => {
        state.card_products = payload?.card_products || [];
        state.price = payload?.price || 0;
        state.card_product_count = payload?.card_product_count || 0;
        state.shipping_fee = payload?.shipping_fee || 0;
        state.outofstock_products = payload?.outOfStockProduct || [];
        state.buy_product_item = payload?.buy_product_item || 0;
      })
  // Fix delete_card_product reducer
    .addCase(delete_card_product.fulfilled, (state, { payload }) => {
            state.successMessage = payload.message;
            
            // This logic correctly removes the item from the nested structure
            state.card_products = state.card_products
                .map(sellerGroup => ({
                    ...sellerGroup,
                    products: sellerGroup.products.filter(
                        product => product._id !== payload.cartItemId
                    )
                }))
                .filter(sellerGroup => sellerGroup.products.length > 0);
            
            state.card_product_count = Math.max(0, state.card_product_count - 1);
        })
        .addCase(delete_card_product.rejected, (state, { payload }) => {
            if (payload && typeof payload === 'object' && payload.error) {
                state.errorMessage = payload.error;
            } else if (payload) {
                state.errorMessage = payload;
            } else {
                state.errorMessage = 'An unknown error occurred during deletion.';
            }
            console.error('Delete product failed:', payload);
        })
      .addCase(quantity_inc.fulfilled, (state, { payload }) => {
        state.successMessage = payload.message;
      })
      .addCase(quantity_dec.fulfilled, (state, { payload }) => {
        state.successMessage = payload.message;
      })
      .addCase(add_to_wishlist.fulfilled, (state, { payload }) => {
        state.successMessage = payload.message;
        state.wishlist_count += 1;
      })
      .addCase(add_to_wishlist.rejected, (state, { payload }) => {
        state.errorMessage = payload.error;
      })
      .addCase(get_wishlist_products.fulfilled, (state, { payload }) => {
        state.wishlist = payload?.wishlists || [];
        state.wishlist_count = payload?.wishlistCount || 0;
      })
      .addCase(remove_wishlist.fulfilled, (state, { payload }) => {
        state.successMessage = payload.message;
        state.wishlist = state.wishlist.filter((item) => item._id !== payload.wishlistId);
        state.wishlist_count = Math.max(0, state.wishlist_count - 1);
      });
  }
});

export const { messageClear, reset_count } = cardSlice.actions;
export default cardSlice.reducer;
