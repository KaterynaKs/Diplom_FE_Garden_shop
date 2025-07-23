import { createSlice } from '@reduxjs/toolkit';


const saveFavorite = localStorage.getItem('favorites')
const initialState = {
  items: saveFavorite ? JSON.parse(saveFavorite) : [],
};

const favoritesProductSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    // Добавление/удаление из избранного
    toggleFavorite: (state, action) => {
      const product = action.payload;
      const existingItemIndex = state.items.findIndex(item => item.id === product.id);

      if (existingItemIndex >= 0) {
        // Если уже в избранном, удаляем
        state.items.splice(existingItemIndex, 1);
      } else {
        // Если нет в избранном, добавляем
        state.items.push(product);
      }
        localStorage.setItem('favorites', JSON.stringify(state.items))
    },
  },
});

export const { toggleFavorite } = favoritesProductSlice.actions;
export default favoritesProductSlice.reducer;