import React from "react";
import "./productCardModalView.scss";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { toggleFavorite } from "../../store/features/favorites/favoritesProductSlice";
import ProductModal from "./ProductModal";
import HeartIcon from "../../icons/HeartIcon";
import CloseModalIcon from "../../icons/CloseModalIcon";
import SaleBanner from "../saleBanner/SaleBanner";
import FavoriteIcon from "../favorites/FavoriteIcon";

const ProductCardModalView = ({ product, onAddToCart, onClose }) => {
  const discountedProduct = {
  ...product,
  discont_price: Number((product.price * 0.5).toFixed(2)),
  isDealOfDay: true,
};

  const dispatch = useDispatch();
  const favorites = useSelector((state) => state.favorites.items);
  const cartItems = useSelector((state) => state.cart.items);
  if (!product) return null;

  const isFavorite = favorites.some((item) => item.id === product.id);

  // добавляет или убирает товар из избранногo
  const handleToggleFavorite = () => {
    console.log("add to favorites:", discountedProduct);

    dispatch(toggleFavorite(discountedProduct));
    console.log(`Состояние избранного для "${product.title}" изменено!`);
  };
 
  //   const handleToggleFavorite = () => {
  //   if (isFavorite) {
  //     dispatch(toggleFavorite(product)); // удалить
  //   } else {
  //     dispatch(toggleFavorite(discountedProduct)); // добавить со скидкой
  //   }
  // }; 
  return (
    <>
      <button className="modal__close" onClick={onClose}>
        <CloseModalIcon />
      </button>
      <h3>50% discount on product of the day!</h3>
      <div className="modal-card">
        <div className="modal-card__image">
          <img
            src={`http://localhost:3333${product?.image || ""}`}
            alt={product?.title || "Product"}
          />
          <span className="discount-label modal-card__discount-label">
            -50%
          </span>
          <div
            className="modal-card__image-icon-heart-wrapper"
            onClick={handleToggleFavorite}
          >
            <HeartIcon
              className={`modal-card__image__icon--heart  
                ${isFavorite ? "active" : ""}`}
            />
          </div>
        </div>
        <div className="modal-card__info">
          <div className="modal__title">{product.title}</div>
          <div className="sale__price-block">
            <span className="sale__price-discount">
 
              ${(product.price * 0.5).toFixed(2)}
 
            </span>

            <span className="sale__price-original">
              ${product.price.toFixed(2)}
            </span>
          </div>
        </div>
      </div>
      <Link
        to="/"
        className=" primary-button modal-card__primary-button"
        onClick={() => {
          onAddToCart(discountedProduct);
          onClose();
        }}
      >
        Add to cart
      </Link>
    </>
  );
};

export default ProductCardModalView;
