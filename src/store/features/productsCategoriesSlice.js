import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Загрузка товаров по категории (из категории приходит category и data)
export const fetchProductsByCategory = createAsyncThunk(
  'products/fetchByCategory',
  async (categoryId) => {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/categories/${categoryId}`);
    if (!res.ok) {
      throw new Error(`Ошибка загрузки: ${res.statusText}`);
    }
    const data = await res.json(); // { category: {...}, data: [...] }
    return data;
  }
);

export const fetchFilteredProducts = createAsyncThunk(
  'products/fetchFiltered',
  async (filters, { getState }) => {
    const { products } = getState();
    const allItems = products.originalItems || products.items;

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
        if (filters.sortOrder === 'az') return a.title.localeCompare(b.title);
        if (filters.sortOrder === 'za') return b.title.localeCompare(a.title);
        return 0;
      });

    return filtered;
  }
);

const productsCategoriesSlice = createSlice({
  name: 'products',
  initialState: {
    items: [],         // отображаемые товары (после фильтра)
    originalItems: [], // оригинальные товары без фильтра
    category: null,
    status: 'idle',
    error: null
  },
  reducers: {
    clearProducts: (state) => {
      state.items = [];
      state.originalItems = [];
      state.category = null;
      state.status = 'idle';
      state.error = null;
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
        state.originalItems = action.payload.data; // сохраняем оригинал
        state.category = action.payload.category;
      })
      .addCase(fetchProductsByCategory.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })

      .addCase(fetchFilteredProducts.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchFilteredProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload; // обновляем только отфильтрованные
      })
      .addCase(fetchFilteredProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  }
});

export const { clearProducts } = productsCategoriesSlice.actions;
export default productsCategoriesSlice.reducer;