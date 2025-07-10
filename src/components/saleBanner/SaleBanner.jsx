import React, { useEffect, useMemo } from 'react';
import './SaleBanner.scss';
import { useDispatch, useSelector } from 'react-redux';
import { fetchSaleProducts, toggleFavorite } from '../../features/saleSlice';
import BasketIcon from "../../icons/BasketIcon";
import HeartIcon from "../../icons/HeartIcon";
import { useNavigate } from 'react-router';
import { addToCart } from "../../features/cartSlice";

const SaleBanner = () => {
  const dispatch = useDispatch();
  const { items: products, status, error, favorites } = useSelector((state) => state.sale);
  const navigate = useNavigate();
  const cartItems = useSelector((state) => state.cart.items);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchSaleProducts());
    }
  }, [dispatch, status]);

  const discountedProducts = useMemo(() => {
    const filtered = products.filter(
      (product) => 
        product.discount_price !== null && product.discount_price !== undefined
    );
    return filtered.sort(() => 0.5 - Math.random()).slice(0, 4);
  }, [products]);

  const handleToggleFavorite = (product) => {
      dispatch(toggleFavorite(product));
      console.log(`Состояние избранного для "${product.title}" изменено!`);
  }

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
    console.log(`Товар "${product.title}" добавлен в корзину!`, cartItems); 
  };

  if (status === 'loading') return <p>Loading...</p>;
  if (status === 'failed') return <p>Error: {error}</p>;

  return (
    <section className="sale">
      <div className="sale__header">
        <h2>Sale</h2>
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

          const isFavorite = favorites.some((item) => item.id === product.id);
          const isInCart = cartItems.some((item) => item.id === product.id);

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

                <div
                  className={`product-card__image__icon--heart ${isFavorite ? 'active' : ''}`}
                  onClick={() => handleToggleFavorite(product)}
                >
                  <HeartIcon />
                </div>
                
                <div
                  className={`product-card__image__icon--bag ${isInCart ? 'active' : ''}`} 
                  onClick={() => handleAddToCart(product)}
                >
                  <BasketIcon />
                </div>
                </div>

              <div className="sale__title-secondary">{product.title}</div>
              <div className="sale__price-block">
                <span className="sale__price-discounted">${product.discount_price}</span>
                <span className="sale__price-original">${product.price}</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default SaleBanner;
