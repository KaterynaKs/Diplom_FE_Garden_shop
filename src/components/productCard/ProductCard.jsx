import React from "react";
import HeartIcon from "../../icons/HeartIcon";
import BasketIcon from "../../icons/BasketIcon";

function ProductCard({ product, isFavorite, isInCart, onToggleFavorite, onAddToCart, onClickImage }) {
  if (!product) return null;

  // Если товар дня — цена со скидкой ровно 50%
  const discountPrice = product.isDealOfDay
    ? product.price * 0.5
    : product.discount_price ?? product.discont_price;

  // Считаем % скидки на основе цены и discountPrice
  const discountPercent = discountPrice && product.price
    ? Math.round(((product.price - discountPrice) / product.price) * 100)
    : null;

  return (
    <li className="product-card">
      <div className="product-card__image">
        <img
          src={`${import.meta.env.VITE_API_URL}${product.image}`}
          alt={product.title}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          onClick={() => onClickImage(product)}
        />
        {discountPercent && discountPercent > 0 && discountPercent < 100 && (
          <span className="discount-label">-{discountPercent}%</span>
        )}

        <div
          className={`product-card__image__icon--heart ${isFavorite ? "active" : ""}`}
          onClick={() => onToggleFavorite(product)}
        >
          <HeartIcon />
        </div>

        <div
          className={`product-card__image__icon--bag ${isInCart ? "active" : ""}`}
          onClick={() => onAddToCart(product)}
        >
          <BasketIcon />
        </div>
      </div>

      <div className="product-card__info">
        <p className="product-card__title">{product.title}</p>
        <p className="product-card__price">
          {discountPrice ? (
            <>
              <strong className="new-price">{discountPrice.toFixed(2)}$</strong>
              <span className="old-price">{product.price.toFixed(2)}$</span>
            </>
          ) : (
            <span className="price">{product.price.toFixed(2)}$</span>
          )}
        </p>
      </div>
    </li>
  );
}

export default ProductCard;