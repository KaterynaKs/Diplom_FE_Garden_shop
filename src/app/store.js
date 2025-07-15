import { configureStore } from "@reduxjs/toolkit";
import cartReducer from '../features/cartSlice';
import productCategoriesReducer from '../features/productsCategoriesSlice';
import categoriesReducer from '../features/categories/categoriesSlice';
import saleReducer from '../features/saleSlice';
import favoritesReducer from '../features/favorites/favoritesProductSlice'
import productReducer from '../features/productSlice';
import allReduser from '../features/allProductSlice';
import modalReducer from '../features/modalSlice';

const store = configureStore({
    reducer: {
        cart: cartReducer,
        categories: categoriesReducer,
        products: productCategoriesReducer,
        product: productReducer,
        sale: saleReducer,
        favorites: favoritesReducer,  
        all: allReduser,      
        modal: modalReducer ,  
    }
})

export default store;

