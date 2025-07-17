import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import "./header.scss";
import Logo from "../../assets/images/logo.svg";
import HeartIcon from "../../icons/HeartIcon";
import FavoriteIcon from "../favorites/FavoriteIcon";
import BasketIcon from "../../icons/BasketIcon";
import MenuMobileIcon from "../../icons/MenuMobileIcon";
import CloseIcon from "../../icons/CloseIcon";
import SunIcon from "../../icons/SunIcon";
import MoonIcon from "../../icons/MoonIcon";
import CartIcon from "../basket/CartIcon";
import { openProductModal } from "../../store/features/modalSlice";
 

const Header = () => {
 const dispatch = useDispatch();


  const [isOpen, setIsOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);


 
const handleOpenProductModal = () => {
   const fakeProduct = {
    id: 1,
    title: "Product",
    price: 30,
    oldPrice: 60,
    
  };
    dispatch(openProductModal(fakeProduct))

};




  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      setIsDarkMode(true);
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark-mode", isDarkMode);
    localStorage.setItem("theme", isDarkMode ? "dark" : "light");
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode((prevMode) => !prevMode);
  };

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };
   const favorites = useSelector(state =>  state.favorites );



  return (
    <header className="header">
      <div className="header__container container">
        <div className="header__logo-wrap">
          <a href="#" className="header__logo">
            <img src={Logo} alt="Logo" />
          </a>
          <button
            type="button"
            className={`header__theme-toggle ${
              isDarkMode
                ? "header__theme-toggle--dark"
                : "header__theme-toggle--light"
            }`}
            onClick={toggleTheme}
          >
            <SunIcon />
            <MoonIcon />
          </button>
        </div>
        <div
          className={`header__bg-mobile ${
            isOpen ? "header__bg-mobile--visible" : ""
          }`}
        ></div>
        <div
          className={`header__nav-wrap ${
            isOpen ? "header__nav-wrap--open" : ""
          }`}
        >
          <div className="header__nav-inner">
            <div className="header__button-close-wrap">
              <button className="header__button-close" onClick={toggleMenu}>
                <CloseIcon />
              </button>
            </div>
            <div className="header__discount">
              <button onClick={handleOpenProductModal} className="  header__discount-label">1 day discount!</button>
            </div>
            <nav className="header__nav nav">
              {/* 
              <ul>
                <li className="nav__link"> */}
                  <Link to="/">Main Page</Link>
               {/*  </li>
                <li className="nav__link"> */}
                  <Link to="/categories">Categories</Link>
            {/*     </li>
                <li className="nav__link"> */}
                  <Link to="/products">All products</Link>
               {/*  </li>
                <li className="nav__link"> */}
                  <Link to="/sale">All sales</Link>
              {/*   </li>
              </ul> */}
            </nav>
          </div>
        </div>
        <div className="header__right-block">
          <div className="header__icons">
            <div className="header__icon-item">
              <Link to="/favorites">
                <FavoriteIcon className = "cart-icon" />
              </Link>
            </div>
            <div className="header__icon-item">
              <Link to="/cart">
                <CartIcon className="cart-icon" />
              </Link>
            </div>
          </div>
          <div className="header__menu-icon">
            <button
              type="button"
              className="button-mobile-menu"
              onClick={toggleMenu}
            >
              <MenuMobileIcon />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
