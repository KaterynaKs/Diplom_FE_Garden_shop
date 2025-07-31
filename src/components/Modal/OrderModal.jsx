// src/components/modal/OrderModal.jsx
import React from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { closeModal } from "../../store/features/modalSlice";
import { clearCart } from "../../store/features/cartSlice";
import CloseModalIcon from "../../icons/CloseModalIcon"
import './OrderModal.scss';

const OrderModal = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleClose = () => {
    dispatch(closeModal());
    dispatch(clearCart());
    navigate("/Cart");
  };

  return (
    <div className="global-overlay" onClick={handleClose}>
      <div className="modal order-modal" onClick={(e) => e.stopPropagation()}>
        <button onClick={handleClose}><CloseModalIcon /></button>
        <h2>Congratulations!</h2>
        <p>Your order has been successfully placed on the website.</p>
        <p>A manager will contact you shortly to confirm your order.</p>
      </div>
    </div>
  );
};

export default OrderModal;
