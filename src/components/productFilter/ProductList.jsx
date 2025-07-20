import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import ProductFilter from './ProductFilter';
import { fetchAllProducts, fetchFilteredProducts } from './allProductSlice';

function ProductList() {
  const dispatch = useDispatch();
  const {list: products, status} = useSelector(state => state.all);

  console.log();
  
  const [filters, setFilters] = useState({
    discountOnly: false,
    priceFrom: '',
    priceTo: '',
    sortOrder: '',
  });

  useEffect(() => {
    dispatch(fetchAllProducts());
  }, [dispatch]);

  useEffect(() => {
    dispatch(fetchFilteredProducts(filters));
  }, [filters, dispatch]);

  return (
    <>
      <ProductFilter filters={filters} onFilterChange={setFilters} />
      <div>
        {products.map(p => (
          <div key={p.id}>{p.title} — ${p.price}</div>
        ))}
      </div>
    </>
  );
}

export default ProductList;