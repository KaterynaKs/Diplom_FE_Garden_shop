import React, { useState, useEffect, useRef } from "react";
import "./ProductFilter1.scss";

function ProductFilter({ filters, onFilterChange, isSalePage = false }) {
  const [localFilters, setLocalFilters] = useState(filters);
  const priceToRef = useRef(null);

  useEffect(() => {
    setLocalFilters(filters);
  }, [filters]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const updatedFilters = {
      ...localFilters,
      [name]: type === "checkbox" ? checked : value,
    };

    setLocalFilters(updatedFilters);

    if (type === "checkbox" || e.target.tagName === "SELECT") {
      onFilterChange(updatedFilters);
    }
  };

  const applyFilter = () => {
    onFilterChange(localFilters);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      if (e.target.name === "priceFrom") {
        e.preventDefault();
        priceToRef.current?.focus();
      } else {
        applyFilter();
      }
    } else if (e.key === "Tab") {
      applyFilter();
    }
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
            onBlur={applyFilter}
            onKeyDown={handleKeyDown}
          />
        </div>
        <div className="product-filter__price">
          <label htmlFor="priceTo" style={{ display: "none" }}>
            to
          </label>
          <input
            id="priceTo"
            name="priceTo"
            type="number"
            placeholder="to"
            value={localFilters.priceTo}
            onChange={handleChange}
            onBlur={applyFilter}
            onKeyDown={handleKeyDown}
            ref={priceToRef}
          />
        </div>
      </div>

      {/* Условный рендеринг для чекбокса "Discount items only" */}
      {!isSalePage && (
        <label className="product-filter__checkbox">
          <input
            type="checkbox"
            name="discountOnly"
            checked={localFilters.discountOnly}
            onChange={handleChange}
          />
          Discount items only
        </label>
      )}

      <div className="product-filter__sort">
        <label htmlFor="sortOrder">Sorted:</label>
        <select
          id="sortOrder"
          name="sortOrder"
          value={localFilters.sortOrder}
          onChange={handleChange}
        >
          <option value="">by default</option>
          <option value="desc">Price: high-low</option>
          <option value="asc">Price: low-high</option>
          <option value="az">A–Z</option>
          <option value="za">Z–A</option>
        </select>
      </div>
    </div>
  );
}

export default ProductFilter;