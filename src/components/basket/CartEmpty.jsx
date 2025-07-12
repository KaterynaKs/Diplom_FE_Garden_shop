import React from "react";
import { Link } from "react-router-dom";
import './cartEmpty.scss'
 
const CartEmpty = () => {
  return (
    <div className="basket container">
      <div className="heading-page">
        <h2>Shopping cart</h2>
        <span className="heading-page__divider"></span>
        <Link to="/" className="back-link">
          Back to the store
        </Link>
      </div>

      <div className="basket-empty_box">
        <p className="basket-empty_text">
          Looks like you have no items in your basket currently.
        </p>

        <div className="basket-empty__button-wrapper">
          <Link to="/products" className="primary-button">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CartEmpty;
   
/* 
const CartEmpty = () => {
  return (
    <div className="basket container">
      <div className="heading-page">
        <h2>Shopping cart</h2>
        <span className="heading-page__divider"></span>
        <Link to="/" className="back-link">
          Back to the store
        </Link>
      </div>

      <div className="basket-empty__box">
        <p className="basket-empty__text">
          Looks like you have no items in your basket currently.
        </p>
        <div className="basket-empty__button-wrapper">
          <Link to="/" className="basket-empty__button">
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CartEmpty;  */

/*  const CartEmpty = () => {
  return (
    <div className="basket container">
      <div className="heading-page">
        <h2>Shopping cart</h2>
        <span className="heading-page__divider"></span>
        <Link to="/" className="back-link">
          Back to the store
        </Link>
      </div>

      <div className="basket__details">
        <p className="basket__text">
          Looks like you have no items in your basket currently.
        </p>

        <div className="basket__back-wrap">
          <Link to="/products" className="primary-button">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CartEmpty; 
  */