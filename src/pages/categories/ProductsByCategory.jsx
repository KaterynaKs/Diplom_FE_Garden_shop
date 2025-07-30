import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { useMediaQuery } from "react-responsive";

import {
  fetchProductsByCategory,
  clearProducts,
} from "../../store/features/productsCategoriesSlice";
import { addToCart } from "../../store/features/cartSlice";
import { toggleFavorite } from "../../store/features/favorites/favoritesProductSlice";

import "../../scss/index.scss";
import "./ProductByCategory.scss";
import ProductFilter from "../../components/ProductFilter/ProductFilter";
import NavigationMenu from "../../components/NavigationMenu/NavigationMenu";
import ProductList from "../../components/ProductList/ProductList";
import { useFilteredProducts } from "../../hooks/useFilteredProducts"; // ⬅️ Подключаем хук

function ProductsByCategory() {
  const navigate = useNavigate();
  const { categoryId } = useParams();
  const dispatch = useDispatch();

  const {
    items: products,
    category,
    status,
    error,
  } = useSelector((state) => state.products);
  const cartItems = useSelector((state) => state.cart.items);
  const favoriteItems = useSelector((state) => state.favorites.items);

  const isTabletOrSmaller = useMediaQuery({ query: "(max-width: 768px)" });

  useEffect(() => {
    dispatch(fetchProductsByCategory(categoryId));
    return () => {
      dispatch(clearProducts());
    };
  }, [categoryId, dispatch]);

  // хук фильтрации
  const { filteredProducts, filters, setFilters } = useFilteredProducts(
    products,
    {
      priceFrom: "",
      priceTo: "",
      discountOnly: false,
      sortOrder: "",
    }
  );

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleAddToCart = (product) => dispatch(addToCart(product));
  const handleToggleFavorite = (product) => dispatch(toggleFavorite(product));
  const handleProductClick = (product) => navigate(`/products/${product.id}`);

  const breadcrumbs = [
    { label: "Main page", onClick: () => navigate("/") },
    { label: "Categories", onClick: () => navigate("/categories") },
    {
      label: (
        <span className="breadcrumb-active">
          {category?.title || categoryId}
        </span>
      ),
    },
  ];

  if (status === "loading") return <p>Загрузка товаров...</p>;
  if (status === "failed") return <p>Ошибка: {error}</p>;
  if (!filteredProducts || filteredProducts.length === 0)
    return <p>Товары по выбранной категории не найдены.</p>;

  return (
    <div className="categories-product container">
      {!isTabletOrSmaller && (
        <NavigationMenu breadcrumbs={breadcrumbs} isVisible={true} />
      )}

      <h2>{category?.title || categoryId}</h2>

      <div className="category-product__filter">
        <ProductFilter filters={filters} onFilterChange={handleFilterChange} />
      </div>

      <ProductList
        products={filteredProducts}
        favoriteItems={favoriteItems}
        cartItems={cartItems}
        onAddToCart={handleAddToCart}
        onToggleFavorite={handleToggleFavorite}
        onClickImage={handleProductClick}
      />
    </div>
  );
}

export default ProductsByCategory;
