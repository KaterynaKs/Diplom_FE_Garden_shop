import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProductById } from '../../features/productSlice';
import './ProductByProducts.scss';
import { useParams } from 'react-router-dom';
import HeartIcon from "../../icons/HeartIcon";

const ProductByProducts = () => { 
  const dispatch = useDispatch();
  const { productId } = useParams();
  const { item: product, status, error } = useSelector((state) => state.product);
  
  useEffect(() => {
    if (productId) {
      dispatch(fetchProductById(productId));
    }
  }, [dispatch, productId]);

  if (status === 'loading') return <p>Loading...</p>;
  if (status === 'failed') return <p>Error: {error}</p>;
  if (!product) return null;

  const discountPercent = product.discount_price
    ? Math.round(((product.price - product.discount_price) / product.price) * 100)
    : null;

    console.log(product)

  return (
    <section className="product">
      <div className="product__container">
        {/* Картинка */}
        <div className="product__image-block">
          <img
            src={`http://localhost:3333${product.image}`}
            alt={product.title}
            className="product__image"
          />
        </div>

        {/* Информация */}
        <div className="product__info">
          <div className="product__header">
            <h2 className="product__title">{product.title}</h2>
            <HeartIcon className="product__icon-heart" />
          </div>

          <div className="product__price-row">
            {product.discount_price ? (
              <>
                <span className="product__price-new">${product.discount_price}</span>
                <span className="product__price-old">${product.price}</span>
                <span className="product__discount-badge">-{discountPercent}%</span>
              </>
            ) : (
              <span className="product__price">${product.price}</span>
            )}
          </div>

          <div className="product__actions">
            <button className="product__quantity-btn">−</button>
            <span className="product__quantity">1</span>
            <button className="product__quantity-btn">+</button>
            <button className="product__add-to-cart">Add to cart</button>
          </div>

          <div className="product__description">
            <h3>Description</h3>
            <p>{product.description}</p>
            <button className="product__read-more">Read more</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductByProducts;


{/*}import { Link } from 'react-router-dom';
<Link to={`/product/${product.id}`}>{product.title}</Link>*/}
