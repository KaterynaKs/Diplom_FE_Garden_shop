import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useMediaQuery } from "react-responsive";

import ProductCard from "../../components/productCard/ProductCard";
import ProductFilter from "../../components/productFilter/ProductFilter";
import NavigationMenu from "../../components/navigationMenu/NavigationMenu";

import { addToCart } from "../../store/features/cartSlice";
import { toggleFavorite } from "../../store/features/favorites/favoritesProductSlice";
import { useFilteredProducts } from "../../hooks/useFilteredProducts";

function Favorites() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isTabletOrSmaller = useMediaQuery({ query: "(max-width: 768px)" });

  const cartItems = useSelector((state) => state.cart.items);
  const favoriteItems = useSelector((state) => state.favorites.items);

  // Используем хук с учётом скидок и товара дня
  const {
    filteredProducts: filteredFavorites,
    filters,
    setFilters,
  } = useFilteredProducts(favoriteItems, {
    priceFrom: "",
    priceTo: "",
    discountOnly: false,
    sortOrder: "",
  });

  const breadcrumbs = [
    { label: "Main page", onClick: () => navigate("/") },
    { label: "Categories", onClick: () => navigate("/categories") },
    { label: <span className="breadcrumb-active">Liked products</span> },
  ];

  const handleFilterChange = (newFilters) => setFilters(newFilters);
  const handleAddToCart = (product) => dispatch(addToCart(product));
  const handleToggleFavorite = (product) => dispatch(toggleFavorite(product));
  const handleProductClick = (product) => navigate(`/products/${product.id}`);

  return (
    <div className="categories-product container">
      {!isTabletOrSmaller && (
        <NavigationMenu breadcrumbs={breadcrumbs} isVisible={true} />
      )}

      <h2>Liked products</h2>

      <ProductFilter filters={filters} onFilterChange={handleFilterChange} />

      {filteredFavorites?.length === 0 ? (
        <p>No favorite products match the filter.</p>
      ) : (
        <ul className="categories-product__cart">
          {filteredFavorites.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isFavorite={true}
              isInCart={cartItems.some((item) => item.id === product.id)}
              onToggleFavorite={handleToggleFavorite}
              onAddToCart={handleAddToCart}
              onClickImage={handleProductClick}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

export default Favorites;

