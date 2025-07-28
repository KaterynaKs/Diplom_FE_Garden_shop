import React, { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router";
import {
  fetchSaleProducts
} from "../../store/features/saleSlice";
import { toggleFavorite } from "../../store/features/favorites/favoritesProductSlice";
import { addToCart } from "../../store/features/cartSlice";

import ProductList from "../../components/productList/ProductList";
import "../productList/productList.scss";
import "./SaleBanner.add.scss"

const SaleBanner = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  //из стора: товары со скидкой, статус запроса и ошибку
  const { items: products, status, error } = useSelector((state) => state.sale);
  const cartItems = useSelector((state) => state.cart.items);
  const favoriteItems = useSelector((state) => state.favorites.items);

  useEffect(() => {
    if (status === "idle") {    //загрузка ещё не началась (статус по умолчанию, initialState)
      dispatch(fetchSaleProducts());    //  для получения списка скидочных товаров
    }
  }, [dispatch, status]);       //зависимости

  const discountedProducts = useMemo(() => {
    return products
      .filter((product) => product.discount_price !== null && product.discount_price !== undefined)
      .sort(() => 0.5 - Math.random())
      .slice(0, 4);
  }, [products]);


  const handleToggleFavorite = (product) => dispatch(toggleFavorite(product));
  const handleAddToCart = (product) => dispatch(addToCart(product));
  const handleProductClick = (product) => navigate(`/products/${product.id}`);

  if (status === "loading") return <p>Loading...</p>;
  if (status === "failed") return <p>Error: {error}</p>;

  return (
    <section className="sale-banner container">
      <div className="sale-banner__header">
        <h2 className="sale-banner__title">Sale</h2>
        <span className="sale-banner__line"></span>
        <Link to='/sale' className="back-link" onClick={() => navigate("/sale")}>
          All sales
        </Link>
      </div>

      <ProductList
        products={discountedProducts}
        favoriteItems={favoriteItems}
        cartItems={cartItems}
        onToggleFavorite={handleToggleFavorite}
        onAddToCart={handleAddToCart}
        onClickImage={handleProductClick}
      />
    </section>
  );
};

export default SaleBanner;