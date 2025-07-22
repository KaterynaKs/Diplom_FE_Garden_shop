import React from "react";
import './productCardModalView.scss'
import { useDispatch, useSelector } from "react-redux";
import { toggleFavorite } from "../../store/features/saleSlice";
import ProductModal from "./ProductModal";
import HeartIcon from "../../icons/HeartIcon";
import CloseModalIcon from "../../icons/CloseModalIcon";
import SaleBanner from "../saleBanner/SaleBanner";
/* import { addToCart } from "../../store/features/cartSlice";
 */
const ProductCardModalView = ({ product, onAddToCart, onClose }) => {
  const discountedProduct = {
    ...product,
    discount_price: Number((product.price* 0.5).toFixed(2)),
  };




  const dispatch = useDispatch();
  const favorites = useSelector((state) => state.sale.favorites);
  const cartItems = useSelector((state) => state.cart.items);
  if (!product) return null;

  const isFavorite = favorites.some((item) => item.id === product.id)

    //добавляет или убирает товар из избранногo
    const handleToggleFavorite = () => {
      console.log('add to favorites:', product);
      
        dispatch(toggleFavorite(discountedProduct));
        console.log(`Состояние избранного для "${product.title}" изменено!`);
    }

  const discountPercent = Math.round(
    ((product.price - product.discount_price) / product.price) * 100
  );

  return (
    <>
      <button className="modal__close" onClick={onClose}>
        <CloseModalIcon />
      </button>
      <h2>50% discount on product of the day!</h2>
      <div className="modal-card">
        <div className="modal-card__image">
          <img
            src={`http://localhost:3333${product?.image || ""}`}
            alt={product?.title || "Product"}
          />
          <span className="discount-label modal-card__discount-label">-50%</span>

          <div className={`modal-card__image__icon--heart  ${isFavorite ? 'active' : ''}`}
            
                   onClick={handleToggleFavorite}
                >
                  <HeartIcon />
                </div>
          
        </div>
        <div className="modal-card__info">
          <div className="modal__title">{product.title}</div>
          <div className="sale__price-block">
            <span className="sale__price-discount">
              ${product.discount_price.toFixed(2)}
            </span>
            <span className="sale__price-original">
              ${product.price.toFixed(2)}
            </span>
          </div>
        </div>
        <button className="modal-card__primary-button" 
        onClick={() => onAddToCart(discountedProduct)}>
    Add to cart
        </button>
      </div>
    </>
  );
};

export default ProductCardModalView;
