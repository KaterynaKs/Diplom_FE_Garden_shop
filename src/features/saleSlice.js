// src/features/saleSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
<<<<<<< HEAD

=======
 
>>>>>>> 52068496e5bf6c3fc4c5b69a8c4d50c528afbf5f
// Загрузка всех товаров со скидкой
export const fetchSaleProducts = createAsyncThunk(
  'sale/fetchSaleProducts',
  async () => {
    const response = await fetch('http://localhost:3333/products/all'); // можно поменять URL
    if (!response.ok) throw new Error('Ошибка при загрузке товаров');
    const data = await response.json();
<<<<<<< HEAD

=======
 
>>>>>>> 52068496e5bf6c3fc4c5b69a8c4d50c528afbf5f
    // Фильтруем только товары со скидкой
    return data.filter(
      (product) =>
        (product.discont_price ?? product.discount_price) &&
        (product.discont_price ?? product.discount_price) < product.price
    );
<<<<<<< HEAD
  }
);

// Фильтрация и сортировка
export const fetchFilteredSaleProducts = createAsyncThunk(
  'sale/fetchFilteredSaleProducts',
  async (filters, { getState }) => {
    const saleItems = getState().sale.originalItems;

    const filtered = saleItems
      .filter((p) => {
        const price = p.discont_price ?? p.discount_price;
        if (filters.priceFrom && price < +filters.priceFrom) return false;
        if (filters.priceTo && price > +filters.priceTo) return false;
        return true;
      })
      .sort((a, b) => {
        if (filters.sortOrder === 'asc')
          return (a.discont_price ?? a.discount_price) - (b.discont_price ?? b.discount_price);
        if (filters.sortOrder === 'desc')
          return (b.discont_price ?? b.discount_price) - (a.discont_price ?? a.discount_price);
        if (filters.sortOrder === 'az') return a.title.localeCompare(b.title);
        if (filters.sortOrder === 'za') return b.title.localeCompare(a.title);
        return 0;
      });

    return filtered;
=======
>>>>>>> 52068496e5bf6c3fc4c5b69a8c4d50c528afbf5f
  }
);
 
// Фильтрация и сортировка
export const fetchFilteredSaleProducts = createAsyncThunk(
  'sale/fetchFilteredSaleProducts',
  async (filters, { getState }) => {
    const saleItems = getState().sale.originalItems;
 
    const filtered = saleItems
      .filter((p) => {
        const price = p.discont_price ?? p.discount_price;
        if (filters.priceFrom && price < +filters.priceFrom) return false;
        if (filters.priceTo && price > +filters.priceTo) return false;
        return true;
      })
      .sort((a, b) => {
        if (filters.sortOrder === 'asc')
          return (a.discont_price ?? a.discount_price) - (b.discont_price ?? b.discount_price);
        if (filters.sortOrder === 'desc')
          return (b.discont_price ?? b.discount_price) - (a.discont_price ?? a.discount_price);
        if (filters.sortOrder === 'az') return a.title.localeCompare(b.title);
        if (filters.sortOrder === 'za') return b.title.localeCompare(a.title);
         return 0;
      });
 
    return filtered;
  }
);
 
const saleSlice = createSlice({
  name: 'sale',
  initialState: {
    items: [],
    originalItems: [],
    favorites: [],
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
    },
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
        state.originalItems = action.payload.map((p) => ({
          ...p,
          discount_price: p.discount_price ?? p.discont_price ?? null,
        }));
        state.items = [...state.originalItems];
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
<<<<<<< HEAD

export const { toggleFavorite, clearSaleProducts } = saleSlice.actions;
export default saleSlice.reducer;
=======
 
export const { toggleFavorite, clearSaleProducts } = saleSlice.actions;
export default saleSlice.reducer;
>>>>>>> 52068496e5bf6c3fc4c5b69a8c4d50c528afbf5f
