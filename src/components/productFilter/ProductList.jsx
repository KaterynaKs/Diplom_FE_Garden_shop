import React from "react";
import { useSelector } from "react-redux";

const ProdoctList = () => {
  const { items, status, error } = useSelector((state) => state.products);

  if (status === "loading") return <p>Loading...</p>;
  if (status === "failed") return <p>Error: {error}</p>;
  if (!items.length) return <p>No products found</p>;

  return (
    <div className="product-list">
      {items.map((product) => (
        <div key={product.id}>
          <h4>{product.title}</h4>
          <p>{product.price} ₽</p>
        </div>
      ))}
    </div>
  );
};

export default ProdoctList;