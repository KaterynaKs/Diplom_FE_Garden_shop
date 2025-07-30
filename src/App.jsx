import React from "react";
import { Routes, Route } from "react-router-dom";
import Cart from "./components/Basket/Cart";
import Home from "./pages/Home/Home";
import Layout from './components/Layout'
import NotFoundBlock from "./pages/NotFoundBlock/NotFoundBlock";
import ProductByProducts from "./pages/Product/ProductByProducts";
import FavoritesSync from "./components/Helpers/FavoritesSync";
import ProductModal from "./components/Modal/ProductModal";
import CartSync from "./components/Helpers/CartSync";
import ScrollToTop from "./components/Helpers/ScrollToTop";
import ProductsByCategory from "./pages/Categories/ProductsByCategory";
import SaleProduct from "./pages/SaleProduct/SaleProduct";
import Favorites from "./pages/Favorites/Favorites";
import AllProduct from "./pages/AllProduct/AllProduct";
import Categories from "./pages/Categories/Categories";


function App() {
  return (
    <>   
    <FavoritesSync/>
    <CartSync />
    <ScrollToTop/>
        <Routes>
          <Route path="/" element={<Layout/>} >
          <Route index element={<Home />} /> {/* main page in Layout */}
          <Route path="cart" element={<Cart />} />
          <Route path="categories" element={<Categories/>} />
          <Route path="categories/:categoryId" element={<ProductsByCategory/>} />
          <Route path="products" element={<AllProduct />} />
          <Route path="products/:productId" element={<ProductByProducts />} />
          <Route path="sale" element={<SaleProduct />} />
          <Route path="favorites" element={<Favorites />} />
          <Route path="cart" element={<Cart />} />
          <Route path="*" element={<NotFoundBlock />} />
          </Route>
        </Routes>
      <ProductModal />
    </>
  );
}

export default App;
