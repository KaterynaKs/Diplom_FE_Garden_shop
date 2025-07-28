import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import "./Header.scss";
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
import { fetchAllProducts } from "../../store/features/allProductSlice";

const Header = () => {
  /*   const products = useSelector((state) => state.all.items);

 */ const allProducts = useSelector((state) => state.all.originalItems);

  const dispatch = useDispatch();

  const [isOpen, setIsOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const handleProductOfTheDay = () => {
    console.log(
      "products in original items:",
      allProducts?.length,
      allProducts
    );

    if (!allProducts || allProducts.length === 0) {
      console.warn("products not in the cartBasket");
      return;
    }

    const saved = JSON.parse(localStorage.getItem("productOfTheDay"));
    const now = new Date();

    // Проверка: прошло ли 24 часа
    if (saved) {
      const savedTime = new Date(saved.timestamp);
      const hoursPassed = (now - savedTime) / 1000 / 60 / 60;

      if (hoursPassed < 24) {
        const existing = allProducts.find((p) => p.id === saved.productId);
        if (existing) {
          dispatch(
            openProductModal({
              ...existing,
              discount_price: Math.round(existing.price * 0.5),
            })
          );
          return;
        }
      }
    }

    // Выбор нового случайного товара
    const randomIndex = Math.floor(Math.random() * allProducts.length);
    const selected = allProducts[randomIndex];

    if (!selected || typeof selected.price !== "number") {
      console.warn("Selected product is invalid or missing price"), selected;
      return;
    }

    const discounted = {
      ...selected,
      discount_price: (selected.price * 0.5).toFixed(2),
    };

    // Сохраняем в localStorage
    localStorage.setItem(
      "productOfTheDay",
      JSON.stringify({
        productId: selected.id,
        timestamp: now.toISOString(),
      })
    );

    dispatch(openProductModal(discounted));
  };

  useEffect(() => {
    if (!allProducts || allProducts.length === 0) {
      dispatch(fetchAllProducts());
    }
  }, [allProducts, dispatch]);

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
  const favorites = useSelector((state) => state.favorites);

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
              <button
                onClick={handleProductOfTheDay}
                className="  header__discount-label"
              >
                1 day discount!
              </button>
            </div>
            <nav className="header__nav nav">
              <ul className="nav__items">
                <li className="nav__link">
                  <Link to="/">Main Page</Link>
                </li>
                <li className="nav__link">
                  <Link to="/categories">Categories</Link>
                </li>
                <li className="nav__link">
                  <Link to="/products">All products</Link>
                </li>
                <li>
                  <Link to="/sale">All sales</Link>
                </li>
              </ul>
            </nav>
          </div>
        </div>
        <div className="header__right-block">
          <div className="header__icons">
            <div className="header__icon-item">
              <Link to="/favorites">
                <FavoriteIcon className="cart-icon" />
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
