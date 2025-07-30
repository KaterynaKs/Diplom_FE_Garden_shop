import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
 
// Асинхронная функция: получаем продукт по id
export const fetchProductById = createAsyncThunk(
  'product/fetchProductById',
  async (productId) => {
    const response = await fetch(`${import.meta.env.VITE_API_URL}/products/${productId}`);
    if (!response.ok) {
      throw new Error('Failed to fetch product');
    }
 
    const raw = await response.json();        // сервер возвращает массив
    const data = raw[0];          // берём первый элемент
 
    return {
      ...data,
      // нормализуем опечатку поля из бэка: discont_price -> discount_price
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
  reducers: {},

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