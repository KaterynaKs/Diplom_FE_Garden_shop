import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useMediaQuery } from "react-responsive";

import ProductCard from "../../components/productcard/ProductCard";
import ProductFilter from "../../components/productFilter/ProductFilter";
import NavigationMenu from "../../components/navigationMenu/NavigationMenu";

import { addToCart } from "../../store/features/cartSlice";
import { toggleFavorite } from "../../store/features/favorites/favoritesProductSlice";

function Favorites() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isTabletOrSmaller = useMediaQuery({ query: "(max-width: 768px)" });

  const [filters, setFilters] = useState({
    priceFrom: "",
    priceTo: "",
    discontOnly: false,
    sortOrder: "",
  });

  const cartItems = useSelector((state) => state.cart.items);
  const favoriteItems = useSelector((state) => state.favorites.items);

  const filteredFavorites = favoriteItems
    .filter((p) => {
 
      const discountPrice = p.discount_price ?? p.discont_price;
      if (filters.discountOnly && !discountPrice) return false;
 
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

  const breadcrumbs = [
    { label: "Main page", onClick: () => navigate("/") },
    { label: "Categories", onClick: () => navigate("/categories") },
    { label: "Liked products" }, // последний элемент — без onClick
  ];

  const handleFilterChange = (newFilters) => setFilters(newFilters);

  const handleAddToCart = (product) => dispatch(addToCart(product));
  const handleToggleFavorite = (product) => dispatch(toggleFavorite(product));

  return (
    <div className="categories-product container">
      {!isTabletOrSmaller && <NavigationMenu breadcrumbs={breadcrumbs} isVisible={true} />}

      <h2>Liked products</h2>

      <ProductFilter filters={filters} onFilterChange={handleFilterChange} />

      {filteredFavorites.length === 0 ? (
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
            />
          ))}         
 
        </ul>
      )}
    </div>
  );
}

export default Favorites;
