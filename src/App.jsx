import React from "react";
import { Routes, Route } from "react-router-dom";
import Cart from "./components/basket/Cart";
import Home from "./pages/Home/Home";
import Layout from './components/Layout'
import NotFoundBlock from "./pages/NotFoundBlock/NotFoundBlock";
import ProductByProducts from "./pages/Product/ProductByProducts";
import FavoritesSync from "./components/helpers/FavoritesSync";
import ProductModal from "./components/modal/ProductModal";
import CartSync from "./components/helpers/CartSync";
import ScrollToTop from "./components/helpers/ScrollToTop";
import ProductsByCategory from "./pages/categories/ProductsByCategory";
import Categories from "./pages/categories/Categories";
import SaleProduct from "./pages/saleProduct/SaleProduct";
import Favorites from "./pages/favorites/Favorites";
import AllProduct from "./pages/allProduct/AllProduct";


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
