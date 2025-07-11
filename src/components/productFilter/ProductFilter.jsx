import React, { useEffect, useState } from "react";
import "../../scss/index.scss";
import "./ProductFilter.scss";

let debounceTimer;

function ProductFilter({ filters, onFilterChange }) {
  const [localFilters, setLocalFilters] = useState(filters);

  useEffect(() => {
    setLocalFilters(filters);
  }, [filters]);

  useEffect(() => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      onFilterChange(localFilters);
    }, 300); // 300ms задержка
    return () => clearTimeout(debounceTimer);
  }, [localFilters]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setLocalFilters((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  return (
    <div className="product-filter">
      <div className="product-filter__fix-price">
        <div className="product-filter__price">
          <label htmlFor="priceFrom">Price</label>
          <input
            id="priceFrom"
            name="priceFrom"
            type="number"
            placeholder="from"
            value={localFilters.priceFrom}
            onChange={handleChange}
            min="0"
            max="99999"
          />
        </div>
        <div className="product-filter__price">
          <label htmlFor="priceTo" style={{ visibility: "hidden" }}>
            to
          </label>
          <input
            id="priceTo"
            name="priceTo"
            type="number"
            placeholder="to"
            value={localFilters.priceTo}
            onChange={handleChange}
            min="0"
            max="99999"
          />
        </div>
      </div>

      <label className="product-filter__checkbox">
        <input
          type="checkbox"
          name="discountOnly"
          checked={localFilters.discountOnly}
          onChange={handleChange}
        />
        Discount items only
      </label>

      <div className="product-filter__sort">
        <label htmlFor="sortOrder">Sorted:</label>
        <select
          id="sortOrder"
          name="sortOrder"
          value={localFilters.sortOrder}
          onChange={handleChange}
        >
          <option value="">-- Select --</option>
          <option value="asc">Price: Low to High</option>
          <option value="desc">Price: High to Low</option>
        </select>
      </div>
    </div>
  );
}

export default ProductFilter;