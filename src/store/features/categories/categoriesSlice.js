import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

//для загрузки категорий с бэкенда
export const fetchCategories = createAsyncThunk(
  'categories/fetchCategories',
  async () => {
    const response = await fetch(`${import.meta.env.VITE_API_URL}/categories/all`);
    if (!response.ok) {
      throw new Error('Failed to fetch categories');   // пробрасываем ошибку для rejected
    }
    return await response.json();     // данные попадут в action.payload у fulfilled
  }
);

const categoriesSlice = createSlice({
  name: 'categories',
  initialState: {
    list: [],
    activeCategory: null,        //// выбранная категория (если нужна фильтрация)
    status: 'idle',
    error: null,
  },
  reducers: {               // синхронный экшен для установки активной категории
    setActiveCategory: (state, action) => {
      state.activeCategory = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.status = 'loading';          // запрос ушёл
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.status = 'succeeded';           // сохраняем данные и статус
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