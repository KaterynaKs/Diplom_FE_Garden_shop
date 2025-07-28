import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useMediaQuery } from "react-responsive";
import SceletonCategory from "../../components/sceletons/SceletonCategory";
<<<<<<< HEAD

=======
>>>>>>> 430a9418ead44c8a20c7aace8d8dde2ca8e1c654
import {
  fetchSaleProducts,
  fetchFilteredSaleProducts,
  clearSaleProducts,
} from "../../store/features/saleSlice";
import { addToCart } from "../../store/features/cartSlice";
import { toggleFavorite } from "../../store/features/favorites/favoritesProductSlice";

import NavigationMenu from "../../components/navigationMenu/NavigationMenu";
import ProductFilter from "../../components/productFilter/ProductFilter";
import ProductList from "../../components/productList/ProductList";
import { useFilteredProducts } from "../../hooks/useFilteredProducts";

function SaleProduct() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { items: products, status, error } = useSelector((state) => state.sale);
  const cartItems = useSelector((state) => state.cart.items);
  const favoriteItems = useSelector((state) => state.favorites.items);

  const { filters, setFilters } = useFilteredProducts(products, {
    priceFrom: "",
    priceTo: "",
    discountOnly: false,
    sortOrder: "",
  });

  const isTabletOrSmaller = useMediaQuery({ query: "(max-width: 700px)" });

  useEffect(() => {
    dispatch(fetchSaleProducts());
    return () => dispatch(clearSaleProducts());
  }, [dispatch]);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    dispatch(fetchFilteredSaleProducts(newFilters));
  };

  const handleAddToCart = (product) => dispatch(addToCart(product));
  const handleToggleFavorite = (product) => dispatch(toggleFavorite(product));
  const handleProductClick = (product) => navigate(`/products/${product.id}`);

  const breadcrumbs = [
  { label: "Main page", onClick: () => navigate("/") },
  { label: <span className="breadcrumb-active">All Sales</span> },
];

  if (status === "loading")  {
    return (
      <ul className="categories-product__cart">
        {[...new Array(36)].map((_, index) => (
          <SceletonCategory key={index} />
        ))}
      </ul>
    )
  }
  if (status === "failed") return <p>Ошибка: {error}</p>;

  return (
    <div className="categories-product container">
      <NavigationMenu breadcrumbs={breadcrumbs} isVisible={!isTabletOrSmaller} />
      <h2>All sales</h2>

      <div className="category-product__filter">
        <ProductFilter
          filters={filters}
          onFilterChange={handleFilterChange}
          isSalePage={true}
        />
      </div>

      <ProductList
        products={products}
        favoriteItems={favoriteItems}
        cartItems={cartItems}
        onToggleFavorite={handleToggleFavorite}
        onAddToCart={handleAddToCart}
        onClickImage={handleProductClick}
      />
    </div>
  );
}

export default SaleProduct;