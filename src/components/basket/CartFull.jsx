import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, updateQuantity } from "../../features/cartSlice";
import { Link } from "react-router-dom";
import Quantity from "../quantity/Quantity";
import CloseIcon from "../../icons/CloseIcon";
import CartOrderForm from "./CartOrderForm";


import "./cartFull.scss"; 

const CartFull = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.cartItems);

  const handleRemove = (id) => {
    dispatch(removeFromCart(id));
  };

  const handleQuantityChange = (id, newQuantity) => {
    dispatch(updateQuantity({ id, quantity: Number(newQuantity) }));
  };

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="basket container">
      <div className="heading-page">
        <h2>Shopping cart</h2>
        <span className="heading-page_divider"></span>
        <Link to="/" className="back-link">
          Back to the store
        </Link>
      </div>

      <div className="basket_details">
        <div className="basket_items">
          {cartItems.map((item) => (
            <div className="basket_item" key={item.id}>
              <div className="basket_cart basket-cart">
                <div className="basket-cart_img">
                  <img src={item.imageUrl} alt={item.name} />
                </div>

                <div className="basket-cart_content">
                  <Link to="/" className="basket-cart_link">
                    {item.name}
                  </Link>

                  <div className="basket-cart_quantity-summary">
                    <div className="basket-cart_quantity">
                      <Quantity
                        type="number"
                        value={item.quantity}
                        onChange={(e) =>
                          handleQuantityChange(item.id, e.target.value)
                        }
                      />
                    </div>
                  </div>

                  <div className="basket-cart_sum-value">
                    <div className="basket-cart_price">
                      ${item.price * item.quantity}
                    </div>
                    {item.comparePrice ? (
                      <div className="basket-cart_compare-price">
                        ${item.comparePrice}
                      </div>
                    ) : null}
                  </div>

                  <button
                    type="button"
                    className="basket-cart_delete"
                    onClick={() => handleRemove(item.id)}
                  >
                    <CloseIcon />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ⬇️ Форма заказа с передачей totalPrice */}
      <CartOrderForm totalPrice={totalPrice} />
    </div>
  );
};

export default CartFull;
