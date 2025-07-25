// ProductListContainer.jsx
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import ProductFilter from '../productFilter/ProductFilter';
import ProductList from '../productList/ProductList';
import { fetchAllProducts, fetchFilteredProducts } from './allProductSlice';

// Импорты action creators для избранного и корзины
import { toggleFavorite } from '../favorites/favoritesSlice';
import { addToCart } from '../cart/cartSlice';
import './productListContainer.scss';

export default function ProductListContainer() {
  const dispatch = useDispatch();
  const { list: products, status } = useSelector(state => state.all);
  const favoriteItems = useSelector(state => state.favorites.items);
  const cartItems = useSelector(state => state.cart.items);

  const [filters, setFilters] = useState({
    discountOnly: false,
    priceFrom: '',
    priceTo: '',
    sortOrder: '',
  });

  useEffect(() => {
    dispatch(fetchAllProducts());
  }, [dispatch]);

  useEffect(() => {
    dispatch(fetchFilteredProducts(filters));
  }, [filters, dispatch]);

  // Функции-обработчики
  const onToggleFavorite = (product) => {
    dispatch(toggleFavorite(product.id));
  };

  const onAddToCart = (product) => {
    dispatch(addToCart(product.id));
  };

  const onProductClick = (product) => {
    // Например, открыть модалку с деталями товара
    console.log('Clicked product', product);
  };

  return (
    <>
      <ProductFilter filters={filters} onFilterChange={setFilters} />
      <ProductList
        products={products}
        favoriteItems={favoriteItems}
        cartItems={cartItems}
        onToggleFavorite={onToggleFavorite}
        onAddToCart={onAddToCart}
        onProductClick={onProductClick}
      />
    </>
  );
}