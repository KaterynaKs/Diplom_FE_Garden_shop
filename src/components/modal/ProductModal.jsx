import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { closeModal } from "../../store/features/modalSlice";
import { addToCart } from "../../store/features/cartSlice";
import CloseIcon from "../../icons/CloseIcon";
import "./productModal.scss";

/* const ProductModal = () => {
  const dispatch = useDispatch();
  const modalData = useSelector((state) => state.modal.modalData);
  const finalPrice = modalData?.price;

  const handleAddToCart = () => {
    dispatch(addToCart(modalData));
  };

  if (!modalData) return null;

  return (
    <div className="global-overlay" onClick={() => dispatch(closeModal())}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h3 className="modal-window__text">
          50% discount on product of the day!
        </h3>

        <div className="modal-window__image">
        { <img
            src={modalData?.image || "/placeholder.png"}
            alt={modalData?.title}
          /> }
          <span className="discount-label">6%</span>
          <div className="modal-window__image-icon-heart" />
        </div>

        <div className="modal-window__info">
          <p className="modal-window__title">{modalData?.title}</p>
          <p className="modal-window__sum-value">Total:</p>
          <div className="modal-window__price">${finalPrice}</div>
        </div>

        <button
          type="button"
          className="basket-cart__delete"
          onClick={handleAddToCart}
        >
          <CloseIcon />
        </button>

        <button className="button" onClick={() => dispatch(closeModal())}>
          <span className="button__inner">Add to cart</span>
        </button>
      </div>
    </div>
  );
};

export default ProductModal;
 */

/* import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { closeModal } from "../../features/modalSlice"; */

const ProductModal = () => {
  const dispatch = useDispatch();
 
const {isOpen , type, data }  = useSelector((state) => state.modal);
 if (!isOpen ||  type !== "product") return null;

 const product = data;

  const handleClose = () => {
    dispatch(closeModal());
  };

  return (
    <div className="global-overlay" onClick={handleClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>🔥 Продукт дня</h2>
     
       <button onClick={handleClose}>Закрыть</button>
   
    
    </div>
    </div>
  );
};

export default ProductModal;
