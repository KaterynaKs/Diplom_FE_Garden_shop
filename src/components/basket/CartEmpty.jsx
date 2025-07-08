import React from "react";
import { Link } from "react-router-dom";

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

        <div className="basket-empty_button">
          <Link to="/products" className="primary-button">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CartEmpty;
