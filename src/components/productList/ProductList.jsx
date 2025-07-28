import React from 'react';
import ProductCard from '../productCard/ProductCard';
import './ProductList1.scss';

function ProductList({ products, favoriteItems, cartItems, onToggleFavorite, onAddToCart, onClickImage }) {
  if (!products.length) return <p>No products found.</p>;

  return (
    <ul className="categories-product__cart">
      {products.map(prod => (
        <ProductCard
          key={prod.id}
          product={prod}
          isFavorite={favoriteItems.some(item => item.id === prod.id)}
          isInCart={cartItems.some(item => item.id === prod.id)}
          onToggleFavorite={() => onToggleFavorite(prod)}
          onAddToCart={() => onAddToCart(prod)}
          onClickImage={() => onClickImage(prod)}
          
        />
      ))}
    </ul>
  );
}

export default ProductList;