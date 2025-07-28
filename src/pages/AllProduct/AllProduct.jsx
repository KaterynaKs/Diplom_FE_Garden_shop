import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useMediaQuery } from "react-responsive";
import SceletonCategory from "../../components/sceletons/SceletonCategory";

import {
  fetchAllProducts,
  clearProducts,
} from "../../store/features/allProductSlice";
import { addToCart } from "../../store/features/cartSlice";
import { toggleFavorite } from "../../store/features/favorites/favoritesProductSlice";

import NavigationMenu from "../../components/navigationMenu/NavigationMenu";
import ProductFilter from "../../components/productFilter/ProductFilter";
import ProductList from "../../components/productList/ProductList";

import { useFilteredProducts } from "../../hooks/useFilteredProducts"; // ⬅️ Подключаем хук
import "../../scss/index.scss";

function AllProduct() {
  const navigate = useNavigate();
  const dispatch = useDispatch();  
  const { items: products, status, error } = useSelector((state) => state.all);
  const cartItems = useSelector((state) => state.cart.items);
  const favoriteItems = useSelector((state) => state.favorites.items);

  const isTabletOrSmaller = useMediaQuery({ query: "(max-width: 700px)" });

  const breadcrumbs = [
  { label: "Main page", onClick: () => navigate("/") },
  { label: <span className="breadcrumb-active">All products</span> },
];

  useEffect(() => {
    dispatch(fetchAllProducts());
    return () => dispatch(clearProducts());
  }, [dispatch]);

  // ✅ Используем хук фильтрации
  const {
    filteredProducts,
    filters,
    setFilters,
  } = useFilteredProducts(products, {
    priceFrom: "",
    priceTo: "",
    discountOnly: false,
    sortOrder: "",
  });

  const handleFilterChange = (newFilters) => setFilters(newFilters);
  const handleAddToCart = (product) => dispatch(addToCart(product));
  const handleToggleFavorite = (product) => dispatch(toggleFavorite(product));
  const handleProductClick = (product) => navigate(`/products/${product.id}`);

  if (status === "loading") {
    return (
      <ul className="categories-product__cart">
        {[...new Array(12)].map((_, index) => (
          <SceletonCategory key={index} />
        ))}
      </ul>
    );
  }
  if (status === "failed") return <p>Ошибка: {error}</p>;
  if (!filteredProducts || filteredProducts.length === 0)
    return <p>No products found for this filter.</p>;

  return (
    <div className="categories-product container">
      {!isTabletOrSmaller && (
        <NavigationMenu breadcrumbs={breadcrumbs} isVisible={true} />
      )}
        <h2>All Products</h2>
      <div className="category-product__filter">
        <ProductFilter filters={filters} onFilterChange={handleFilterChange} />
      </div>
        <ProductList
        products={filteredProducts}
        favoriteItems={favoriteItems}
        cartItems={cartItems}
        onToggleFavorite={handleToggleFavorite}
        onAddToCart={handleAddToCart}
        onClickImage={handleProductClick}
      />
 
    </div>
  );
}

export default AllProduct;