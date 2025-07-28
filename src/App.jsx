import React from "react";
import { Routes, Route } from "react-router-dom";
import Cart from "./components/basket/Cart";
import Home from "./pages/Home/Home";
import Layout from './components/Layout.jsx'
import NotFoundBlock from "./pages/NotFoundBlock/NotFoundBlock";
import ProductsByCategory from "./pages/Categories/ProductsByCategory";
import Categories from "./pages/Categories/Categories";
import ProductByProducts from "./pages/Product/ProductByProducts";
import AllProduct from "./pages/AllProduct/AllProduct";
import SaleProduct from "./pages/SaleProduct/SaleProduct";
import Favorites from "./pages/Favorites/Favorites"
import FavoritesSync from "./components/helpers/FavoritesSync";
import ProductModal from "./components/modal/ProductModal";
import CartSync from "./components/helpers/CartSync";


function App() {
  return (
    <>   
    <FavoritesSync/>
    <CartSync />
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
