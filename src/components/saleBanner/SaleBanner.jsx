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
      <div className="sale__header">
        <h2 className="sale__title">Sale</h2>
        <div className="sale__line"></div>
        <button
          className="sale__button"
          onClick={() => navigate('/sales')}
        >
          All sales
        </button>
      </div>

      <div className="sale__grid">
        {discountedProducts.map((product) => {
          const discountPercent = Math.round(
            ((product.price - product.discount_price) / product.price) * 100
          );

          return (
            <div className="sale__card" key={product.id}>
              <div
                className="sale__image"
                style={{
                  backgroundImage: `url(http://localhost:3333${product.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              >
                <span className="sale__badge">-{discountPercent}%</span>
                <div className="sale__icon sale__icon--heart">
                  <HeartIcon />
                </div>
                <div className="sale__icon sale__icon--bag">
                  <BasketIcon />
                </div>
              </div>

              <div className="sale__title-text">{product.title}</div>
              <div className="sale__price-block">
                <span className="sale__price--new">${product.discount_price}</span>
                <span className="sale__price--old">${product.price}</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default SaleBanner;