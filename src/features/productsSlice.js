import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchProductsByCategory = createAsyncThunk(
  'products/fetchByCategory',
  async (categoryId) => {
    const res = await fetch(`http://localhost:3333/categories/${categoryId}`);
    const data = await res.json(); // data.category, data.data
    return data;
  }
);

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    items: [],
    category: null,
    status: 'idle',
    error: null
  },
  reducers: {
    clearProducts: (state) => {
      state.items = [];
      state.category = null;
      state.status = 'idle';
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProductsByCategory.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchProductsByCategory.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload.data;
        state.category = action.payload.category;
      })
      .addCase(fetchProductsByCategory.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  }
});

export const { clearProducts } = productsSlice.actions;
export default productsSlice.reducer;