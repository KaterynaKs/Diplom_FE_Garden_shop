import React, { useEffect, useMemo } from 'react';
import './SaleBanner.scss';
import { useDispatch, useSelector } from 'react-redux';
import { fetchSaleProducts } from '../../features/saleSlice';
import BasketIcon from "../../icons/BasketIcon";
import HeartIcon from "../../icons/HeartIcon";
import { useNavigate } from 'react-router';

const SaleBanner = () => {
  const dispatch = useDispatch();
  const { items: products, status, error } = useSelector((state) => state.sale);
  const navigate = useNavigate();

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchSaleProducts());
    }
  }, [dispatch, status]);

  const discountedProducts = useMemo(() => {
    const filtered = products.filter((product) => product.discount_price !== null && product.discount_price !== undefined);
    return filtered.sort(() => 0.5 - Math.random()).slice(0, 4);
  }, [products]);

  if (status === 'loading') return <p>Loading...</p>;
  if (status === 'failed') return <p>Error: {error}</p>;

  return (
    <section className="sale">
      <div className="sale-header">
        <h2>Sale</h2>
        <div className="line"></div>
        <button
          className="all-sales"
          onClick={() => navigate('/sales')}
        >
          All sales
        </button>
      </div>

      <div className="sale-grid">
        {discountedProducts.map((product) => {
          const discountPercent = Math.round(
            ((product.price - product.discount_price) / product.price) * 100
          );

          return (
            <div className="sale-card" key={product.id}>
              <div
                className="sale-image"
                style={{
                  backgroundImage: `url(http://localhost:3333${product.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              >
                <span className="discount-badge">-{discountPercent}%</span>
                <div className="icon-heard">
                  <HeartIcon />
                </div>
                <div className="icon-bag">
                  <BasketIcon />
                </div>                
              </div>

              <div className="category-title">{product.title}</div>
              <div className="price-block">
                <span className="discount-price">${product.discount_price}</span>
                <span className="old-price">${product.price}</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default SaleBanner;
