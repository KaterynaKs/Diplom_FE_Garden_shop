import React from "react";

const ProductCardModalView = ({ product }) => {
    console.log("product for Modal:", product);
    
  if (!product) return null;

  return (
    <div className="product-card modal-version">
      <img
        src={`http://localhost:3333${product?.image || ""}`}
        alt={product?.title || "Product"}
        className="modal-product-image"
      />
      <h3>{product?.title}</h3>
      <div className="price-wrapper">
        <strong className="new-price">${product?.discount_price}</strong>
        <span className="old-price">${product?.price}</span>
      </div>
      <span className="discount-label">-50%</span>
      <p className="product-description">
        {product?.description || "Описание недоступно"}
      </p>
    </div>
  );
};

export default ProductCardModalView;
