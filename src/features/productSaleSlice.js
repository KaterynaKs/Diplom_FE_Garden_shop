import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Загрузка только товаров со скидкой
export const fetchSaleProducts = createAsyncThunk(
  'sale/fetchSaleProducts',
  async () => {
    const res = await fetch('https://exam-server-5c4e.onrender.com/products/all');
    if (!res.ok) {
      throw new Error(`Ошибка загрузки товаров со скидкой: ${res.statusText}`);
    }
    const data = await res.json();

    // ✅ Оставляем только товары, у которых есть скидка
    return data.filter(product => product.discont_price && product.discont_price < product.price);
  }
);

// Фильтрация и сортировка товаров со скидкой
export const fetchFilteredSaleProducts = createAsyncThunk(
  'sale/fetchFilteredSaleProducts',
  async (filters, { getState }) => {
    const saleItems = getState().sale.originalItems;

    const filtered = saleItems
      .filter(p => {
        if (filters.priceFrom && p.discont_price < +filters.priceFrom) return false;
        if (filters.priceTo && p.discont_price > +filters.priceTo) return false;
        return true;
      })
      .sort((a, b) => {
        if (filters.sortOrder === 'asc') return a.discont_price - b.discont_price;
        if (filters.sortOrder === 'desc') return b.discont_price - a.discont_price;
        if (filters.sortOrder === 'az') return a.title.localeCompare(b.title);
        if (filters.sortOrder === 'za') return b.title.localeCompare(a.title);
        return 0;
      });

    return filtered;
  }
);

const productSaleSlice = createSlice({
  name: 'sale',
  initialState: {
    items: [],
    originalItems: [],
    status: 'idle',
    error: null,
  },
  reducers: {
    clearSaleProducts: (state) => {
      state.items = [];
      state.originalItems = [];
      state.status = 'idle';
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSaleProducts.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchSaleProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.originalItems = action.payload;
        state.items = action.payload;
      })
      .addCase(fetchSaleProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })

      .addCase(fetchFilteredSaleProducts.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchFilteredSaleProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchFilteredSaleProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export const { clearSaleProducts } = productSaleSlice.actions;
export default productSaleSlice.reducer;