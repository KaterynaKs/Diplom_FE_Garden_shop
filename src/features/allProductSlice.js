import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// загрузка всех товаров с сервера
export const fetchAllProducts = createAsyncThunk(
  'all/fetchAllProducts',
  async () => {
    const res = await fetch('https://exam-server-5c4e.onrender.com/products/all');
    if (!res.ok) {
      throw new Error(`Ошибка загрузки всех товаров: ${res.statusText}`);
    }
    const data = await res.json(); // ожидаем массив товаров
    return data;
  }
);

// Асинхронный thunk для фильтрации товаров на клиенте
export const fetchFilteredProducts = createAsyncThunk(
  'all/fetchFilteredProducts',
  async (filters, { getState }) => {
    const allItems = getState().all.originalItems;

    const filtered = allItems
      .filter(p => {
        if (filters.discountOnly && !p.discont_price) return false;
        if (filters.priceFrom && p.price < +filters.priceFrom) return false;
        if (filters.priceTo && p.price > +filters.priceTo) return false;
        
        return true;
      })
      .sort((a, b) => {
        if (filters.sortOrder === 'asc') return a.price - b.price;
        if (filters.sortOrder === 'desc') return b.price - a.price;
        if (filters.sortOrder === 'az') return a.title.localeCompare(b.title);   // A–Z
  if (filters.sortOrder === 'za') return b.title.localeCompare(a.title); 
        return 0;
      });

    return filtered;
  }
);

const allProductSlice = createSlice({
  name: 'all',
  initialState: {
    items: [],         // текущие товары с учётом фильтров
    originalItems: [], // все загруженные товары без фильтров
    status: 'idle',
    error: null,
  },
  reducers: {
    clearProducts: (state) => {
      state.items = [];
      state.originalItems = [];
      state.status = 'idle';
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllProducts.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchAllProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.originalItems = action.payload;
        state.items = action.payload;
      })
      .addCase(fetchAllProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })

      .addCase(fetchFilteredProducts.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchFilteredProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchFilteredProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export const { clearProducts } = allProductSlice.actions;
export default allProductSlice.reducer;