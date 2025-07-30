import React from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header/Header";
import Footer from "./Footer/Footer"; 
import AppModals from "./Modal/AppModals";


const Layout = () => {
  return (
    <div className="layout">
    
      <header>
        <Header />
      </header>
      <main>
        <Outlet />
      </main>
      <footer>
        <Footer />
      </footer>
      <AppModals />
    </div>
  );
};

export default Layout;
