import React from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Footer from "./components/footer/Footer";
import Header from "./components/header/Header";
import Cart from "./components/basket/Cart";
import Home from "./pages/Home/Home";
import Categories from "./pages/Categories";
import Products from "./pages/Products";
import Sale from "./pages/Sale";
import NotFoundBlock from "./pages/NotFoundBlock/NotFoundBlock";

function App() {
  return (
    <>
   
        <Routes>
          <Route path="/" element={<Layout />} >
          <Route index element={<Home />} /> {/* main page in Layout */}
          <Route path="cart" element={<Cart />} />
          <Route path="categories" element={<Categories />} />
          <Route path="products" element={<Products />} />
          <Route path="sale" element={<Sale />} />
          <Route path="*" element={<NotFoundBlock />} />
          </Route>
        </Routes>
      
    </>
  );
}

export default App;
