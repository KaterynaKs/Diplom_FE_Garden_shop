import React, { useEffect, useRef } from 'react';
import './productCart.scss';

const ProductCard = ({ image, title, onClose, fallbackSrc = '/fallback.png' }) => {
  const contentRef = useRef(null);
  const prevActiveRef = useRef(null);

  useEffect(() => {
    // запоминаем, куда вернуть фокус
    prevActiveRef.current = document.activeElement;

    // блокируем скролл страницы
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // закрыть по Esc
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);

    // фокус внутрь модалки
    contentRef.current?.focus();

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      // возвращаем фокус туда, где он был
      prevActiveRef.current?.focus?.();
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