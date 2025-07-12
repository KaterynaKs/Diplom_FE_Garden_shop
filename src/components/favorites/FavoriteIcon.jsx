import React from "react";
import { useSelector } from "react-redux";
import CounterBadge from "../basket/CounterBadge";
import HeartIcon from "../../icons/HeartIcon";

const FavoriteIcon = () => {
  const favoritesCount = useSelector((state) => state.favorites.items.length);

  return (
    <div className="header__favorites-wrapper" style={{ position: "relative" }}>
      <HeartIcon  />
      <CounterBadge count={favoritesCount} />
    </div>
  );
};

export default FavoriteIcon;
