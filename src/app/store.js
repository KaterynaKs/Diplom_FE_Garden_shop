import { configureStore } from "@reduxjs/toolkit";
import cartReducer from '../../src/features/cartSlice';
import productsReducer from '../features/productsSlice'
import categoriesReducer from '../features/categories/categoriesSlice';
import saleReducer from '../features/saleSlice';

const store = configureStore({
    reducer: {
        cart: cartReducer,
        categories: categoriesReducer,
        products: productsReducer,
        sale: saleReducer,
    }
})

export default store;

