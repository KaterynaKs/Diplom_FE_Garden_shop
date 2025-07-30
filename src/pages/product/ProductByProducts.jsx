import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import { fetchProductById } from "../../store/features/productSlice";
import Quantity from "../../components/Quantity/Quantity";
import HeartIcon from "../../icons/HeartIcon";
import "./ProductByProducts.scss";
import { toggleFavorite } from "../../store/features/favorites/favoritesProductSlice";
import { addToCart } from "../../store/features/cartSlice";
import ProductCard from "../../components/Modal/Productcart";

const ProductByProducts = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { productId } = useParams();

  //берёт товар, статус загрузки и ошибку из Redux-хранилища
  const { item: product, status, error } = useSelector((state) => state.product);

  //модальное окно
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  //добавляет или удаляет
  const handleToggleFavorite = (product) => {
    dispatch(toggleFavorite(product));
    console.log(`Состояние избранного для "${product.title}" изменено!`);
  }

  //есть ли товар в избранном
  const favoriteItems = useSelector((state) => state.favorites.items);
  const isFavorite = product?.id && favoriteItems.some((item) => item?.id === product.id);

  //загружает товар
  useEffect(() => {
    if (productId) {
      dispatch(fetchProductById(productId));
    }
  }, [dispatch, productId]);

  const [quantity, setQuantity] = useState(1);

  //счётчик
  const handleQuantityChange = (newQuantity) => {
    if (newQuantity >= 1) {
      setQuantity(newQuantity);
    }
  };

  //добавление в корзину
  const handleAddToCart = () => {
    dispatch(addToCart({ ...product, quantity }));  // это значение из счетчика
  };

  //вызов текста
  const [isExpanded, setIsExpanded] = useState(false);
  const toggleReadMore = () => {
    setIsExpanded(!isExpanded);
  };

  //рендер
  if (status === "loading") return <p>Loading...</p>;
  if (status === "failed") return <p>Error: {error}</p>;
  if (!product) return null;

  //рассчет процентa скидки
  const discountPercent = product.discount_price
    ? Math.round(((product.price - product.discount_price) / product.price) * 100)
    : null;

  return (
    <section className="product">
      <div className="product__nav__wrapper">
        <div className="product__nav">
          <button className="back-link" onClick={() => navigate("/")}>Main page</button>
          <span className="product__connector__line"></span>
          <button className="back-link" onClick={() => navigate("/categories")}>Categories</button>
          <span className="product__connector__line"></span>
          <button className="back-link" onClick={() => navigate(`/categories/${product.categoryId}`)}>Tools and equipment</button>
          <span className="product__connector__line"></span>
          <button className="back-link__title" disabled>{product.title}</button>
        </div>
      </div>

      <div className="product__header--one">
        <h2 className="product__title">{product.title}</h2>
        <div
          className={`product__image__icon--heart ${isFavorite ? 'active' : ''}`}
          onClick={() => handleToggleFavorite(product)}
        >
          <HeartIcon />
        </div>
      </div>

      <div className="product__container">
        <div className="product__image-block">
          <img
            src={`${import.meta.env.VITE_API_URL}${product.image}`}
            alt={product.title}
            className="product__image"
            onClick={() => setIsModalOpen(true)} // добавить это!
            style={{ cursor: 'zoom-in' }}
          />
          <span className="discount-label--one">
            -{discountPercent || 0}%
          </span>
        </div>

        <div className="product__info-wrapper">
          <div className="product__info">
            <div className="product__header--two">
              <h2 className="product__title">{product.title}</h2>
              <div
                className={`product__image__icon--heart ${isFavorite ? 'active' : ''}`}
                onClick={() => handleToggleFavorite(product)}
              >
                <HeartIcon />
              </div>
            </div>

            <div className="product__price-row">
              <div className="product__price-info">
                {product.discount_price ? (
                  <>
                    <div className="product__price-new">${product.discount_price.toFixed(2)}</div>

                    <div className="product__price-old-wrapper">
                      <span className="product__price-old">${product.price.toFixed(2)}</span>
                    </div>
                    <span className="discount-label--two">
                      -{discountPercent || 0}%
                    </span>
                  </>
                ) : (
                  <span className="product__price-original">
                    ${product.price.toFixed(2)}
                  </span>
                )}
              </div>
            </div>

            <div className="product__purchase-row">
              <div className="product__quantity-block">
                <Quantity value={quantity} onChange={handleQuantityChange} />
              </div>
              <div className="product__button-wrapper">
                <button
                  type="button"
                  className="primary-button"
                  onClick={handleAddToCart}>
                  Add to Cart
                </button>
              </div>
            </div>
          </div>

          {/*Это максимум, что возможно без ref, useEffect, констант, DOM и `классов.*/}
          {/* для 1440px */}
          <div className="product__description--two">
            <h3>Description</h3>
            <p className={`product__text ${isExpanded ? 'expanded' : ''}`}>
              {product.description}
            </p>
            {
              product.description.length > 160 &&
              product.description.split(' ').length > 20 &&
              window.innerWidth < 1200 && (
                <span className="product__read-more" onClick={toggleReadMore}>
                  {isExpanded ? 'Hide' : 'Read more'}
                </span>
              )
            }
          </div>
        </div>

        {/* для 768px */}
        <div className="product__description--one">
          <h3>Description</h3>
          <p className={`product__text ${isExpanded ? 'expanded' : ''}`}>
            {product.description}
          </p>
          {
            product.description.length > 160 &&
            product.description.split(' ').length > 20 &&
            window.innerWidth < 1200 && (
              <span className="product__read-more" onClick={toggleReadMore}>
                {isExpanded ? 'Hide' : 'Read more'}
              </span>
            )
          }
        </div>

        {isModalOpen && (
          <ProductCard
            image={`${import.meta.env.VITE_API_URL}${product.image}`}
            title={product.title}
            onClose={closeModal}
          />
        )}
      </div>
    </section>
  );
};

export default ProductByProducts;
