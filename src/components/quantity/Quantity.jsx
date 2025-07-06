import React from 'react';

import './quantity.scss'
import MinusIcon from '../../icons/MinusIcon'
import PlusIcon from '../../icons/PlusIcon'

const Quantity = ({ value, onChange }) => {
  const handleDecrease = () => {
    if (value > 1) {
      onChange(value - 1);
    }
  };

  const handleIncrease = () => {
    onChange(value + 1);
  };

  return (
    <form onSubmit={(e) => e.preventDefault()} className='quantity'>
      <button className='quantity__button quantity__button--minus' type="button" onClick={handleDecrease}>
        <MinusIcon />
      </button>
      <input
        type="text"
        className='quantity__input'
        value={value}
        readOnly
        name="quantity"
      />
      <button className='quantity__button quantity__button--plus' type="button" onClick={handleIncrease}>
        <PlusIcon />
      </button>
    </form>
  );
}

export default Quantity;
