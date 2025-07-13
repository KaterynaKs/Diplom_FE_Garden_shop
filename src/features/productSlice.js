import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
 
export const fetchProductById = createAsyncThunk(
  'product/fetchProductById',
  async (productId) => {
    const response = await fetch(`http://localhost:3333/products/${productId}`);
    if (!response.ok) {
      throw new Error('Failed to fetch product');
    }
 
    const raw = await response.json();
    const data = raw[0];
 
    return {
      ...data,
       discount_price: data.discont_price,
    };
 
  } 
);
 
const productSlice = createSlice({
  name: 'product',
  initialState: {
    item: null,
    status: 'idle',
    error: null,
  },
  reducers: {
    toggleFavorite: (state, action) => {
      const product = action.payload;
      const index = state.favorites.findIndex((p) => p.id === product.id);

      if (index !== -1) {
        state.favorites.splice(index, 1);
      } else {
        state.favorites.push(product); 
      }
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProductById.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.item = action.payload;
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});
 
export default productSlice.reducer;