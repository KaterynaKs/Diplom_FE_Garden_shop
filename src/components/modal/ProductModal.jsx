import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { closeModal } from "../../store/features/modalSlice";
 import { addToCart } from "../../store/features/cartSlice";
 import ProductCardModalView from "../modal/ProductCardModalView";
import "./ProductModal.scss";

const ProductModal = () => {
  const dispatch = useDispatch();
  const { isOpen, type, data: product } = useSelector((state) => state.modal);

  if (!isOpen || type !== "product" || !product) return null;

   const handleAddToCart = () => {
    if (!product) return
    dispatch(addToCart(product));
    handleClose();
  };


  const handleClose = () => dispatch(closeModal());

  return (
    <div className="global-overlay" onClick={handleClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        
        <ProductCardModalView product={product} 
        onAddToCart={(product)=> dispatch(addToCart(product))}
        onClose={() => dispatch(closeModal())}/>
        
      </div>
    </div>
  );
};

export default ProductModal;
