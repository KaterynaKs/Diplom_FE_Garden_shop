import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { useMediaQuery } from "react-responsive";

import {
  fetchProductsByCategory,
  fetchFilteredProducts,
  clearProducts,
} from "../../store/features/productsCategoriesSlice";
import { addToCart } from "../../store/features/cartSlice";
import { toggleFavorite } from "../../store/features/favorites/favoritesProductSlice";

import "../../scss/index.scss";
import "./ProductsByCategory.scss";

import ProductFilter from "../../components/productFilter/ProductFilter";
import NavigationMenu from "../../components/navigationMenu/NavigationMenu";
import ProductList from "../../components/productList/ProductList";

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

  const { items: products, category, status, error } = useSelector(
    (state) => state.products
  );
  const cartItems = useSelector((state) => state.cart.items);
  const favoriteItems = useSelector((state) => state.favorites.items);

  const isTabletOrSmaller = useMediaQuery({ query: "(max-width: 700px)" });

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

  const breadcrumbs = [
    { label: "Main page", onClick: (nav) => nav("/") },
    { label: "Categories", onClick: (nav) => nav("/categories") },
    { label: category?.title || categoryId, onClick: null }, // последний — не кликабельный и подсвечен
  ];

  if (status === "loading") return <p>Загрузка товаров...</p>;
  if (status === "failed") return <p>Ошибка: {error}</p>;
  if (!products || products.length === 0)
    return <p>Товары по выбранной категории не найдены.</p>;

  return (
    <div className="categories-product container">
      {/* Навигация — показывается только при ширине экрана больше 700px */}
      {!isTabletOrSmaller && <NavigationMenu breadcrumbs={breadcrumbs} isVisible={true} />}

      <h2>{category?.title || categoryId}</h2>

      {/* Фильтр */}
      <div className="category-product__filter">
        <ProductFilter filters={filters} onFilterChange={handleFilterChange} />
      </div>

      {/* Список товаров с передачей обработчиков и статусов */}
      <ProductList
        products={products}
        favoriteItems={favoriteItems}
        cartItems={cartItems}
        onAddToCart={handleAddToCart}
        onToggleFavorite={handleToggleFavorite}
        onClickImage={(product) => navigate(`/products/${product.id}`)}
      />
    </div>
  );
}

export default ProductsByCategory;