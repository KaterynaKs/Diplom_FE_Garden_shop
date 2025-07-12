import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { toogleFavorite } from "../../features/favorites/favoritesProductSlice";
import HeartIcon from "../../icons/HeartIcon";

const ProdoctList = () => {
  const dispatch = useDispatch();
  const favorites = useSelector((state) => state.favorites.items);

  const { items, status, error } = useSelector((state) => state.products);

  if (status === "loading") return <p>Loading...</p>;
  if (status === "failed") return <p>Error: {error}</p>;
  if (!items.length) return <p>No products found</p>;

  return (
    <div className="product-list">
      {items.map((product) => {
        const isFavorite = favorites.some((item) => item.id === product.id);
        return (
          <div key={product.id}>
            <HeartIcon
              isFavorite={isFavorite}
              onClick={() => dispatch(toogleFavorite(product))}
            />
            <h4>{product.title}</h4>
            <p>{product.price} ₽</p>
          </div>
        );
      })}
    </div>
  );
};

export default ProdoctList;
