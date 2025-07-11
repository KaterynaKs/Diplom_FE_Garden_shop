import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';


export const fetchCategories = createAsyncThunk(
  'categories/fetchCategories',
  async () => {
    const response = await fetch('http://localhost:3333/categories/all');
    if (!response.ok) {
      throw new Error('Failed to fetch categories');
    }
    return await response.json();
  }
);

const categoriesSlice = createSlice({
  name: 'categories',
  initialState: {
    list: [],
    activeCategory: null,
    status: 'idle',
    error: null,
  },
  reducers: {
    setActiveCategory: (state, action) => {
      state.activeCategory = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.list = action.payload;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});


export const { setActiveCategory } = categoriesSlice.actions;
export default categoriesSlice.reducer;