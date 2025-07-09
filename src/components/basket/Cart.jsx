import React from "react";
import { useSelector } from "react-redux";
import CartEmpty from "./CartEmpty";
import CartFull from "./CartFull";

const Cart = () => {
  const cartItems = useSelector((state) => state.cart.cartItems);

  return <>{cartItems.length === 0 ? <CartEmpty /> : <CartFull />}</>;
};

export default Cart;
