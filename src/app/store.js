import { configureStore } from "@reduxjs/toolkit";
import cartReducer from '../features/cartSlice';
import productsReducer from '../features/productsSlice'
import categoriesReducer from '../features/categories/categoriesSlice';
import saleReducer from '../features/saleSlice';
import favoritesReducer from '../features/favorites/favoritesProductSlice'
import productReducer from '../features/productSlice';
import allReduser from '../features/allProductSlice';

const store = configureStore({
    reducer: {
        cart: cartReducer,
        categories: categoriesReducer,
        products: productsReducer,
        product: productReducer,
        sale: saleReducer,
        favorites: favoritesReducer,  
        all: allReduser,      
    }
})

export default store;

