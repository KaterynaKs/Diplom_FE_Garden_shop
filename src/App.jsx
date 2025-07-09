import React from "react";
import { Routes, Route } from "react-router-dom";
import Cart from "./components/basket/Cart";
import Home from "./pages/Home/Home";
import Layout from './components/Layout.jsx'
import Products from "./pages/Products";
import Sale from "./pages/Sale";
import NotFoundBlock from "./pages/NotFoundBlock/NotFoundBlock";
import ProductsByCategory from "./pages/categories/ProductsByCategory";
import Categories from "./pages/categories/Categories";
import ProductByProducts from "./pages/product/ProductByProducts";

function App() {
  return (
    <>   
        <Routes>
          <Route path="/" element={<Layout/>} >
          <Route index element={<Home />} /> {/* main page in Layout */}
          <Route path="cart" element={<Cart />} />
          <Route path="categories" element={<Categories/>} />
          <Route path="categories/:categoryId" element={<ProductsByCategory/>} />
          <Route path="products" element={<Products />} />
          <Route path="products/:productId" element={<ProductByProducts />} />
          <Route path="sale" element={<Sale />} />
          <Route path="cart" element={<Cart />} />
          <Route path="*" element={<NotFoundBlock />} />
          </Route>
        </Routes>
      
    </>
  );
}

export default App;
