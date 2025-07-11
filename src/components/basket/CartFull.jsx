import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeFromCart, updateQuantity } from "../../features/cartSlice";
import { Link } from "react-router-dom";
import Quantity from "../quantity/Quantity";
import CloseIcon from "../../icons/CloseIcon";
import CartOrderForm from "./CartOrderForm";
import "./cartFull.scss";

const CartFull = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const handleRemove = (id) => {
    dispatch(removeFromCart(id));
  };

  const handleQuantityChange = (id, newQuantity) => {
    dispatch(updateQuantity({ id, quantity: Number(newQuantity) }));
  };

  const totalPrice = cartItems.reduce((sum, item) => {
    const price = item.discont_price || item.price;
    return sum + price * item.quantity;
  }, 0);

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
        <div className="basket__items">
          {cartItems.map((item) => {
            const finalPrice = item.discont_price || item.price;
            return (
              <div className="basket__item" key={item.id}>
                <div className="basket-cart">
                  <div className="basket-cart__img">
                    <img
                      src={`http://localhost:3333${item.image}`}
                      alt={item.title}
                    />
                  </div>

                  <div className="basket-cart__content">
                    <h4 className="basket-cart__link">{item.title}</h4>
                    <div className="basket-cart__quantity-summary">
                      <div className="basket-cart__quantity">
                        <Quantity
                          type="number"
                          value={item.quantity}
                          onChange={(newValue) =>
                            handleQuantityChange(item.id, newValue)
                          }
                        />
                      </div>

                      <div className="basket-cart__sum-value">
                        <div className="basket-cart__price">
                          ${finalPrice * item.quantity}
                        </div>

                        {item.discont_price && (
                          <div className="basket-cart__compare-price">
                            <s>${item.price * item.quantity}</s>
                          </div>
                        )}
                      </div>
                    </div>
                    <button
                      type="button"
                      className="basket-cart__delete"
                      onClick={() => handleRemove(item.id)}
                    >
                      <CloseIcon />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="basket__order box-content">
          <h3>Order details</h3>

          <div className="basket__count-items">{cartItems.length} items</div>

          <div className="basket__total-wrap">
            <span>Total</span>
            <span className="basket__total h1">${totalPrice}</span>
          </div>

          <form className="basket__order-form order-form">
            <input
              type="text"
              name="name"
              className="input-control"
              placeholder="Name"
            />
            <input
              type="text"
              name="phone"
              className="input-control"
              placeholder="Phone number"
            />
            <input
              type="email"
              name="email"
              className="input-control"
              placeholder="Email"
            />
            <button type="submit" className="primary-button">
              Order
            </button>
          </form>
        </div>

        <div className="basket__back-wrap visible-xs">
          <Link to="/" className="back-link">
            Back to the store
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CartFull;
