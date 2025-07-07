import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import {
  fetchProductsByCategory,
  clearProducts,
} from "../../features/productsSlice";
import "../../scss/index.scss";
import "./ProductsByCategory.scss";

function ProductsByCategory() {
  const navigate = useNavigate();
  const { categoryId } = useParams();
  const dispatch = useDispatch();

  const {
    items: products,
    category,
    status,
    error,
  } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProductsByCategory(categoryId));
    return () => {
      dispatch(clearProducts());
    };
  }, [categoryId, dispatch]);

  if (status === "loading") return <p>Загрузка товаров...</p>;
  if (status === "failed") return <p>Ошибка: {error}</p>;

  return (
    <div className="categories-product">
      {/* Навигационное меню */}
      <div className="categories-product__nav__wraper">
        <div className="categories-product__nav">
          <button className="back-link" onClick={() => navigate("/")}>
            Main page
          </button>
          <span className="categories-product__connector__line"></span>
          <button className="back-link" onClick={() => navigate("/categories")}>
            Categories
          </button>
          <span className="categories-product__connector__line"></span>
          <button className="back-link">
            {category?.title || categoryId}
          </button>
        </div>
      </div>

      {/* Заголовок и карточки */}
      <h1>{category?.title || categoryId}</h1>
      <ul className="categories-product__cart">
        {products.map((prod) => {
          const price = prod.price;
          const discountPrice = prod.discont_price; // <-- убедитесь, что поле так и называется
          const hasDiscount = price && discountPrice && price !== 0;
          const discountPercent = hasDiscount
            ? Math.round(((price - discountPrice) / price) * 100)
            : null;
          const showDiscount = discountPercent !== null && discountPercent < 100;

          return (
            <li key={prod.id} className="product-card">
              <div className="product-card__image">
                <img
                  src={`http://localhost:3333${prod.image}`}
                  alt={prod.title}
                />
                {showDiscount && (
                  <span className="discount-label">-{discountPercent}%</span>
                )}
                <button className="primary-button">Add to cart</button>
              </div>
              <div className="product-card__info">
                <p className="product-card__title">{prod.title}</p>
                <p className="product-card__price">
                  {discountPrice ? (
                    <>
                      <strong className="new-price">
                        {Math.round(discountPrice)}$
                      </strong>
                      <span className="old-price">{Math.round(price)}$</span>
                    </>
                  ) : (
                    <span className="price">{Math.round(price)}$</span>
                  )}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default ProductsByCategory;
