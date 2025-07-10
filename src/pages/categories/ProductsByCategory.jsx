import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import {
  fetchProductsByCategory,
  clearProducts,
} from "../../features/productsSlice";
import { addToCart } from "../../features/cartSlice";
import { toggleFavorite } from "../../features/favorites/favoritesProductSlice"; 
import "../../scss/index.scss";
import "../categories/ProductsByCategory.scss";
import HeartIcon from "../../icons/HeartIcon";
import BasketIcon from "../../icons/BasketIcon";
import ProductFilter from "./ProductFilter";

function ProductsByCategory() {
  const navigate = useNavigate();
  const { categoryId } = useParams();
  const dispatch = useDispatch();

  const {
    items: products, // Renaming 'items' to 'products' from productsSlice
    category,
    status,
    error,
  } = useSelector((state) => state.products);

  // Access cartItems correctly from the cart slice state
  const items = useSelector((state) => state.cart.items); // Corrected: state.cart.cartItems
  const favoriteItems = useSelector((state) => state.favorites.items);

  useEffect(() => {
    dispatch(fetchProductsByCategory(categoryId));
    return () => {
      dispatch(clearProducts());
    };
  }, [categoryId, dispatch]);

  if (status === "loading") return <p>Загрузка товаров...</p>;
  if (status === "failed") return <p>Ошибка: {error}</p>;

  // Handler for adding to cart
  const handleAddToCart = (product) => {
    // Dispatch addToCart action with the product
    dispatch(addToCart(product));
    console.log(`Товар "${product.title}" добавлен в корзину!`, items); // Optional: log for confirmation
  };

  
  const handleToggleFavorite = (product) => {
    dispatch(toggleFavorite(product));
    console.log(`Состояние избранного для "${product.title}" изменено!`);
  };

  return (
    <div className="categories-product">
      {/* Navigation menu */}
      <div className="categories-product__nav__wraper">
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
      <div className="categories-product__nav2">
        <ProductFilter/>
      </div>
      <ul className="categories-product__cart">
        {products.map((prod) => {
          const price = prod.price;
          const discountPrice = prod.discont_price;
          const hasDiscount = price && discountPrice && price !== 0;
          const discountPercent = hasDiscount
            ? Math.round(((price - discountPrice) / price) * 100)
            : null;
          const showDiscount = discountPercent !== null && discountPercent < 100;
          const isFavorite = favoriteItems.some(item => item.id === prod.id);
          const isInCart = items.some(item => item.id === prod.id);

          return (
            <li key={prod.id} className="product-card">
              <div className="product-card__image">
                <img
                  src={`http://localhost:3333${prod.image}`}
                  alt={prod.title}
                />
                {showDiscount && (
                  <span className="discount-label">-{discountPercent}%</span>
                )}                
                <button
                  className="primary-button"
                  onClick={() => handleAddToCart(prod)}
                >
                  Add to cart
                </button>
                {/* Heart Icon (Favorite) */}
                <div
                  className={`product-card__image__icon--heart ${isFavorite ? 'active' : ''}`}
                  onClick={() => handleToggleFavorite(prod)}
                >
                  <HeartIcon />
                </div>
                
                <div
                  className={`product-card__image__icon--bag ${isInCart ? 'active' : ''}`} 
                  onClick={() => handleAddToCart(prod)}
                >
                  <BasketIcon />
                </div>
              </div>
              <div className="product-card__info">
                <p className="product-card__title">{prod.title}</p>
                <p className="product-card__price">
                  {discountPrice ? (
                    <>
                      <strong className="new-price">
                        {Math.round(discountPrice)}$
                      </strong>
                      <span className="old-price">{Math.round(price)}$</span>
                    </>
                  ) : (
                    <span className="price">{Math.round(price)}$</span>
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