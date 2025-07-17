import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import {
  fetchProductsByCategory,
  fetchFilteredProducts,
  clearProducts,
} from "../../store/features/productsCategoriesSlice";
import { addToCart } from "../../store/features/cartSlice";
import { toggleFavorite } from "../../store/features/favorites/favoritesProductSlice";

import "../../scss/index.scss";
import "./ProductsByCategory.scss";

import HeartIcon from "../../icons/HeartIcon";
import BasketIcon from "../../icons/BasketIcon";
import ProductFilter from "../../components/productFilter/ProductFilter";

function ProductsByCategory() {
  const navigate = useNavigate();
  const { categoryId } = useParams();
  const dispatch = useDispatch();

  const [filters, setFilters] = useState({
    priceFrom: "",
    priceTo: "",
    discountOnly: false,
    sortOrder: "",
  });

  const {
    items: products,
    category,
    status,
    error,
  } = useSelector((state) => state.products);

  const cartItems = useSelector((state) => state.cart.items);
  const favoriteItems = useSelector((state) => state.favorites.items);

  useEffect(() => {
    dispatch(fetchProductsByCategory(categoryId));
    return () => {
      dispatch(clearProducts());
    };
  }, [categoryId, dispatch]);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    dispatch(fetchFilteredProducts({ ...newFilters, categoryId }));
  };

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
  };

  const handleToggleFavorite = (product) => {
    dispatch(toggleFavorite(product));
  };

  if (status === "loading") return <p>Загрузка товаров...</p>;
  if (status === "failed") return <p>Ошибка: {error}</p>;

  return (
    <div className="categories-product">
      {/* Навигация */}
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
          <button className="back-link">
            {category?.title || categoryId}
          </button>
        </div>
      </div>

      <h2>{category?.title || categoryId}</h2>

      {/* Фильтр */}
      <div className="category-product__filter">
        <ProductFilter filters={filters} onFilterChange={handleFilterChange} />
      </div>

      {/* Товары */}
      <ul className="categories-product__cart">
        {products?.map((prod) => {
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
                  onClick={() => navigate(`/products/${prod.id}`)}
                  style={{ cursor: "pointer" }}
                />
                {discountPercent && discountPercent < 100 && (
                  <span className="discount-label">-{discountPercent}%</span>
                )}

                {/* Добавление в корзину */}
                <button
                  className="primary-button"
                  onClick={() => handleAddToCart(prod)}
                >
                  Add to cart
                </button>

                {/* Иконка фавориты */}
                <div
                  className={`product-card__image__icon--heart ${
                    isFavorite ? "active" : ""
                  }`}
                  onClick={() => handleToggleFavorite(prod)}
                >
                  <HeartIcon />
                </div>

                {/* Иконка корзины */}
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
                      <span className="old-price">
                        {Math.round(prod.price)}$
                      </span>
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
    </div>
  );
}

export default ProductsByCategory;