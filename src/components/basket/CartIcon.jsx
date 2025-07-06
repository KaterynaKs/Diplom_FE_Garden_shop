import React from "react";
import { useSelector } from "react-redux";
import "../header/header.scss";
  import CounterBadge from './CounterBadge';
 import BasketIcon from "../../icons/BasketIcon";
 
const CartIcon = () => {




  const totalCount = useSelector((state) =>
    Array.isArray(state.cart.items)
      ? state.cart.items.reduce((sum, item) => sum + item.quantity, 0)
      : 0
  );

  return (
   
      <div className="header__cart-wrapper" style={{position:'relative'}}>
        <BasketIcon />

        <CounterBadge count={totalCount} />
      </div>
    
  
 
  );
};

export default CartIcon;
