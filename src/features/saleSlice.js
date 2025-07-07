import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchSaleProducts = createAsyncThunk(
  'products/fetchSaleProducts',
  async () => {
    const response = await fetch('http://localhost:3333/products/all');

    if (!response.ok) {
      throw new Error('Failed to fetch sale products');
    }

    const data = await response.json();
    return data;
  }
);

const saleSlice = createSlice({
  name: 'sale',
  initialState: {
    items: [],
    status: 'idle',
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchSaleProducts.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchSaleProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload.map((product) => ({
          ...product,
          discount_price: product.discount_price ?? product.discont_price ?? null
        }));
      })
      .addCase(fetchSaleProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  }
});
 
export default saleSlice.reducer;
  