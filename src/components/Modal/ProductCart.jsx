import React, { useEffect, useRef } from 'react';
import './ProductCart.scss';

const ProductCard = ({ image, title, onClose, fallbackSrc = '/fallback.png' }) => {
  const contentRef = useRef(null);
  const prevActiveRef = useRef(null);

  useEffect(() => {
    // блокируем скролл страницы
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // закрыть по Esc
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  return (
    <div
      className="image-modal"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className="image-modal__content"
        ref={contentRef}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={image}
          alt={title}
          draggable={false}
          onError={(e) => {
            e.currentTarget.src = fallbackSrc;
          }}
        />
      </div>
    </div>
  );
};

export default ProductCard;