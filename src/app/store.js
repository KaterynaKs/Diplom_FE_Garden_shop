import { configureStore } from "@reduxjs/toolkit";
import cartReducer from '../../src/features/cartSlice';
import productsReducer from '../features/productsSlice'
import categoriesReducer from '../features/categoriesSlice';

const store = configureStore({
    reducer: {
        cart: cartReducer,
        categories: categoriesReducer,
        products: productsReducer,    
    }
})

export default store;

