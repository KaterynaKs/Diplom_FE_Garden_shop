 import React, { useMemo } from "react";
import { useSelector } from "react-redux";
import OrderModal from "./OrderModal";
import ProductModal from "./ProductModal";

const AppModals = () => {
  const modalType = useSelector((state) => state.modal.type);
  const isOpen = useSelector((state) => state.modal.isOpen);

  // ➕ Получаем товар дня из localStorage
  const productOfTheDay = useMemo(() => {
    const saved = localStorage.getItem("productOfTheDay");
    if (!saved) return null;

    const parsed = JSON.parse(saved);
    const price = parsed.price;

    return {
      ...parsed,
      discont_price: Number((price * 0.5).toFixed(2)),
    };
  }, []);

  if (!isOpen) return null;

  if (modalType === "product") {
    return <ProductModal product={productOfTheDay} />;
  }

  if (modalType === "order") {
    return <OrderModal />;
  }

  return null;
};

export default AppModals;
