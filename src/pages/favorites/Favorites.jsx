import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useMediaQuery } from "react-responsive";

import { addToCart } from "../../store/features/cartSlice";
import { toggleFavorite } from "../../store/features/favorites/favoritesProductSlice";

import "../../scss/index.scss";
import HeartIcon from "../../icons/HeartIcon";
import BasketIcon from "../../icons/BasketIcon";
import ProductFilter from "../../components/productFilter/ProductFilter";

function Favorites() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [filters, setFilters] = useState({
    priceFrom: "",
    priceTo: "",
    discountOnly: false,
    sortOrder: "",
  });

  const cartItems = useSelector((state) => state.cart.items);
  const favoriteItems = useSelector((state) => state.favorites.items);

  // Логика показа навигации в зависимости от ширины экрана
  const isTabletOrSmaller = useMediaQuery({ query: "(max-width: 768px)" });

  const filteredFavorites = favoriteItems
    .filter((p) => {
      if (filters.discountOnly && !p.discont_price) return false;
      if (filters.priceFrom && p.price < +filters.priceFrom) return false;
      if (filters.priceTo && p.price > +filters.priceTo) return false;
      return true;
    })
    .sort((a, b) => {
      if (filters.sortOrder === "asc") return a.price - b.price;
      if (filters.sortOrder === "desc") return b.price - a.price;
      if (filters.sortOrder === "az") return a.title.localeCompare(b.title);
      if (filters.sortOrder === "za") return b.title.localeCompare(a.title);
      return 0;
    });

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
  };

  const handleToggleFavorite = (product) => {
    dispatch(toggleFavorite(product));
  };

  return (
    <div className="categories-product container">
      {/* Навигация - показываем только если ширина экрана больше 768px */}
      {!isTabletOrSmaller && (
        <div className="categories-product__nav-wrapper">
          <div className="categories-product__nav">
            <button className="back-link" onClick={() => navigate("/")}>
              Main page
            </button>
            <span className="categories-product__connector__line"></span>
            <button className="back-link" onClick={() => navigate("/categories")}>
              Categories
            </button>
            <span className="categories-product__connector__line"></span>
            <button className="back-link">Liked products</button>
          </div>
        </div>
      )}

      <h2>Liked products</h2>

      {/* Фильтр */}
      <div className="category-product__filter">
        <ProductFilter filters={filters} onFilterChange={handleFilterChange} />
      </div>

      {/* Товары */}
      {filteredFavorites.length === 0 ? (
        <p>No favorite products match the filter.</p>
      ) : (
        <ul className="categories-product__cart">
          {filteredFavorites.map((prod) => {
            const discountPercent =
              prod.discont_price && prod.price
                ? Math.round(((prod.price - prod.discont_price) / prod.price) * 100)
                : null;

            const isFavorite = true;
            const isInCart = cartItems.some((item) => item.id === prod.id);

            return (
              <li key={prod.id} className="product-card">
                <div className="product-card__image">
                  <img
                    src={`http://localhost:3333${prod.image}`}
                    alt={prod.title}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                  {discountPercent && discountPercent < 100 && (
                    <span className="discount-label">-{discountPercent}%</span>
                  )}

                  {/* <button
                    className="primary-button"
                    onClick={() => handleAddToCart(prod)}
                  >
                    Add to cart
                  </button> */}

                  <div
                    className={`product-card__image__icon--heart ${
                      isFavorite ? "active" : ""
                    }`}
                    onClick={() => handleToggleFavorite(prod)}
                  >
                    <HeartIcon />
                  </div>

                  <div
                    className={`product-card__image__icon--bag ${
                      isInCart ? "active" : ""
                    }`}
                    onClick={() => handleAddToCart(prod)}
                  >
                    <BasketIcon />
                  </div>
                </div>

                <div className="product-card__info">
                  <p className="product-card__title">{prod.title}</p>
                  <p className="product-card__price">
                    {prod.discont_price ? (
                      <>
                        <strong className="new-price">
                          {Math.round(prod.discont_price)}$
                        </strong>
                        <span className="old-price">{Math.round(prod.price)}$</span>
                      </>
                    ) : (
                      <span className="price">{Math.round(prod.price)}$</span>
                    )}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default Favorites;