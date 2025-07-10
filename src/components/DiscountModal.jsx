import React from "react";
import {createPortal} from 'react-dom';
import './discountModal.scss'

const DiscountModal = ({ onClose }) => {
  return  createPortal(
    <div className="discount-modal">
      <button className="close-btn" onClick={onClose}>
        ❌
      </button>
      <h2>50% discount on product of the day!</h2>
      {/* Здесь можешь вставить картинку, описание и кнопку "Add to cart" */}
    </div>,
    document.getElementById("modal-root")
  );
};

export default DiscountModal;
