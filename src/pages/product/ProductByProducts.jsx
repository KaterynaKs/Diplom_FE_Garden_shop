import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import { fetchProductById } from "../../features/productSlice";
import Quantity from "../../components/quantity/Quantity";
import HeartIcon from "../../icons/HeartIcon";
import "./ProductByProducts.scss";

const ProductByProducts = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { productId } = useParams();

  const { item: product, status, error } = useSelector((state) => state.product);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (productId) {
      dispatch(fetchProductById(productId));
    }
  }, [dispatch, productId]);

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity >= 1) {
      setQuantity(newQuantity);
    }
  };

  if (status === "loading") return <p>Loading...</p>;
  if (status === "failed") return <p>Error: {error}</p>;
  if (!product) return null;

  const discountPercent = product.discount_price
    ? Math.round(((product.price - product.discount_price) / product.price) * 100)
    : null;

    console.log('Цена:', product.price);
console.log('Скидка:', product.discount_price);

  return (
    <section className="product">
      <div className="product__nav__wrapper">
        <div className="product__nav">
          <button onClick={() => navigate("/")}>Main page</button>
          <button onClick={() => navigate("/categories")}>Categories</button>
          <button onClick={() => navigate("/products")}>Tools and equipment</button>
          <button disabled>{product.title}</button>
        </div>
      </div>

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
            <div className="product__price-info">
              {product.discount_price ? (
                <>
                  <span className="product__price-new">${product.discount_price}</span>
                  <span className="product__price-old">${product.price}</span>
                  <div className="product__price-old-wrapper">    
                    <span className="product__discount-badge">-{discountPercent}%</span>
                  </div>                  
                </>
              ) : (
                <span className="product__price">${product.price}</span>
              )}
            </div>
          </div>

          <div className="product__purchase-row">
            <div className="product__quantity-block">
              <Quantity value={quantity} onChange={handleQuantityChange} />
            </div>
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
