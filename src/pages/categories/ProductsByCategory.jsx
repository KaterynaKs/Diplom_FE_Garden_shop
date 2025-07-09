import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import {
  fetchProductsByCategory,
  clearProducts,
} from "../../features/productsSlice";
import "../../scss/index.scss";
import "./ProductsByCategory.scss";
import {addToCart} from '../../features/cartSlice';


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
    <div className="category-product">
      {/* Навигационное меню */}
      <div className="category-product__nav__wraper">
        <div className="category__nav">
          <button className="back-link" onClick={() => navigate("/")}>
            Main page
          </button>
          <span className="category__connector__line"></span>
          <button className="back-link" onClick={() => navigate("/categories")}>
            Categories
          </button>
          <span className="category__connector__line"></span>
          <button className="back-link" >
            {category?.title || categoryId}
          </button>
        </div>
      </div>

      {/* Заголовок и карточки */}
      <h1>{category?.title || categoryId}</h1>
      <ul className="category-product__cart">
        {products.map((prod) => (
          <li key={prod.id} className="product-card">
            <div className="product-card__image">
              <img
                src={`http://localhost:3333${prod.image}`}
                alt={prod.title}
              />
              <button className="primary-button"
              onClick={()=> dispatch(addToCart(prod))}>
                Add to cart
              </button>
            </div>
            <div className="product-card__info">

              <p className="product-card__title">{prod.title}</p>
              <p className="product-card__price">
                {prod.discont_price ? (
                  <>
                  <strong className="new-price">{Math.round(prod.discont_price)}$</strong>
                    <span className="old-price">{Math.round(prod.price)}$</span>
                    
                  </>
                ) : (
                  <span className="price">{Math.round(prod.price)}$</span>
                )}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ProductsByCategory;

