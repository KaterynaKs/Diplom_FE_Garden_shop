import React, { useState } from "react";
import "../../scss/index.scss";
import './ProductFilter.scss';


const ProductFilter = ({ onFilterChange }) => {
  const [priceFrom, setPriceFrom] = useState("");
  const [priceTo, setPriceTo] = useState("");
  const [discountOnly, setDiscountOnly] = useState(false);
  const [sortOrder, setSortOrder] = useState("");

  const handleApplyFilters = () => {
    onFilterChange({
      priceFrom,
      priceTo,
      discountOnly,
      sortOrder,
    });
  };

  return (
    <div className="product-filter__wraper">
      <div className="product-filter__fix-price"> 
        <label>Price from:</label>
        <input
          type="number"
          value={priceFrom}
          onChange={(e) => setPriceFrom(e.target.value)}
          min="0"
        />
      </div>

      <div>
        <label>Price to:</label>
        <input
          type="number"
          value={priceTo}
          onChange={(e) => setPriceTo(e.target.value)}
          min="0"
        />
      </div>

      <div>
        <label>
          <input
            type="checkbox"
            checked={discountOnly}
            onChange={(e) => setDiscountOnly(e.target.checked)}
          />
          Discount items only
        </label>
      </div>

      <div>
        <label>Sorted:</label>
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
        >
          <option value="">-- Select --</option>
          <option value="asc">Price: Low to High</option>
          <option value="desc">Price: High to Low</option>
        </select>
      </div>
      <button onClick={handleApplyFilters}>Apply Filters</button>
    </div>
  );
};

export default ProductFilter;
