import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useMediaQuery } from "react-responsive";

import {
  fetchAllProducts,
  fetchFilteredProducts,
  clearProducts,
} from "../../store/features/allProductSlice";
import { addToCart } from "../../store/features/cartSlice";
import { toggleFavorite } from "../../store/features/favorites/favoritesProductSlice";

import "../../scss/index.scss";
import HeartIcon from "../../icons/HeartIcon";
import BasketIcon from "../../icons/BasketIcon";
import ProductFilter from "../../components/productFilter/ProductFilter";

function AllProduct() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [filters, setFilters] = useState({
    priceFrom: "",
    priceTo: "",
    discountOnly: false,
    sortOrder: "",
  });

  const {
    items: products,
    status,
    error,
  } = useSelector((state) => state.all);

  const cartItems = useSelector((state) => state.cart.items);
  const favoriteItems = useSelector((state) => state.favorites.items);

  // Проверка ширины экрана
  const isTabletOrSmaller = useMediaQuery({ query: "(max-width: 700px)" });

  useEffect(() => {
    dispatch(fetchAllProducts());
    return () => {
      dispatch(clearProducts());
    };
  }, [dispatch]);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    dispatch(fetchFilteredProducts(newFilters));
  };

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
  };

  const handleToggleFavorite = (product) => {
    dispatch(toggleFavorite(product));
  };

  if (status === "loading") return <p>Загрузка товаров...</p>;
  if (status === "failed") return <p>Ошибка: {error}</p>;
  if (!products || products.length === 0) return <p>No products found for this filter.</p>;

  return (
    <div className="categories-product container">

      {/* Навигация — показывается только при ширине > 700px */}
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
            <button className="back-link">All Products</button>
          </div>
        </div>
      )}

      <h2>All Products</h2>

      {/* Фильтр */}
      <div className="category-product__filter">
        <ProductFilter filters={filters} onFilterChange={handleFilterChange} />
      </div>

      {/* Товары */}
      <ul className="categories-product__cart">
        {products.map((prod) => {
          const discountPercent =
            prod.discont_price && prod.price
              ? Math.round(((prod.price - prod.discont_price) / prod.price) * 100)
              : null;

          const isFavorite = favoriteItems.some((item) => item.id === prod.id);
          const isInCart = cartItems.some((item) => item.id === prod.id);

          return (
            <li key={prod.id} className="product-card">
              <div className="product-card__image">
                <img
                  src={`http://localhost:3333${prod.image}`}
                  alt={prod.title}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  onClick={() => navigate(`/products/${prod.id}`)}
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
                  className={`product-card__image__icon--heart ${isFavorite ? "active" : ""}`}
                  onClick={() => handleToggleFavorite(prod)}
                >
                  <HeartIcon />
                </div>

                <div
                  className={`product-card__image__icon--bag ${isInCart ? "active" : ""}`}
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
                        {prod.discont_price.toFixed(2)}$
                      </strong>
                      <span className="old-price">
                        {prod.price.toFixed(2)}$
                      </span>
                    </>
                  ) : (
                    <span className="price">{prod.price.toFixed(2)}$</span>
                  )}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default AllProduct;