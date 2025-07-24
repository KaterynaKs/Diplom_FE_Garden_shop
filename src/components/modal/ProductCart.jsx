import React from 'react';

const ProductCard = ({ image, title, onClose }) => {
  return (
    <div className="image-modal" onClick={onClose}>
      <div className="image-modal__content" onClick={(e) => e.stopPropagation()}>
        <img src={image} alt={title} />
      </div>
    </div>
  );
};

export default ProductCard;