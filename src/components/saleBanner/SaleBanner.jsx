import React, { useEffect, useMemo } from 'react';
import './SaleBanner.scss';
import { useDispatch, useSelector } from 'react-redux';
import { fetchSaleProducts } from '../../store/features/saleSlice';
import { toggleFavorite } from '../../store/features/favorites/favoritesProductSlice';
import BasketIcon from "../../icons/BasketIcon";
import HeartIcon from "../../icons/HeartIcon";
import { useNavigate } from 'react-router';
import { addToCart } from "../../store/features/cartSlice";

const SaleBanner = () => {
  const dispatch = useDispatch();
  const { items: products, status, error } = useSelector((state) => state.sale);
  const navigate = useNavigate();
  const cartItems = useSelector((state) => state.cart.items);
  const favoriteItems = useSelector((state) => state.favorites.items);

  const handleToggleFavorite = (product) => {
    dispatch(toggleFavorite(product));
    console.log(`Состояние избранного для "${product.title}" изменено!`);
  }

  //получение товаров со скидкой
  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchSaleProducts());
    }
  }, [dispatch, status]);

  //продукты, у которых есть discount_price
  const discountedProducts = useMemo(() => {
    const filtered = products.filter(
      (product) =>
        product.discount_price !== null && product.discount_price !== undefined
    );
    return filtered.sort(() => 0.5 - Math.random()).slice(0, 4);
  }, [products]);

  //добавляет товар в корзину cartSlice
  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
  };

  //находится ли товар в избранном или в корзине
  if (status === 'loading') return <p>Loading...</p>;
  if (status === 'failed') return <p>Error: {error}</p>;

  return (
    <section className="sale">
      <div className="sale__header">
        <h2>Sale</h2>
        <div className="sale__line"></div>
        <button
          className="sale__button"
          onClick={() => navigate('/sale')}
        >
          All sales
        </button>
      </div>

      {/*Рендер карточек со скидкой*/}
      <div className="sale__grid">
        {discountedProducts.map((product) => {
          const discountPercent = Math.round(
            ((product.price - product.discount_price) / product.price) * 100
          );
          
          const isFavorite = favoriteItems.some((item) => item.id === product.id);
          const isInCart = cartItems.some((item) => item.id === product.id);

          return (
            <div className="sale__card" key={product.id}>
              <div
                className="sale__image"
                style={{
                  backgroundImage: product.image
                    ? `url(http://localhost:3333${product.image})`
                    : 'none'
                }}
                onClick={() => navigate(`/products/${product.id}`)}

              >
                <span className="discount-label">-{discountPercent}%</span>

                <div
                  className={`sale__image__icon--heart ${isFavorite ? 'active' : ''}`}
                  onClick={(e) => {
                     e.stopPropagation(); // не даём всплыть sale__img
                     handleToggleFavorite(product);
                  }}
                >
                  <HeartIcon />
                </div>

                <div
                  className={`sale__image__icon--bag ${isInCart ? 'active' : ''}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAddToCart(product);
                  }}
                >
                  <BasketIcon />
                </div>
              </div>

              <div className="sale__title-secondary">{product.title}</div>
              <div className="sale__price-block">
                <span className="sale__price-discounted">${Math.round(product.discount_price)}</span>
                <span className="sale__price-original">${Math.round(product.price)}</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default SaleBanner;
