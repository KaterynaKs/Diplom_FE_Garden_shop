import React from "react";
import { useSelector } from "react-redux";
import OrderModal from "./OrderModal";
import ProductModal from "./ProductModal";

const AppModals = () => {
  const modalType = useSelector((state) => state.modal.type);
  const isOpen = useSelector((state) => state.modal.isOpen);

  if (!isOpen) return null;

  if (modalType === "product") return <ProductModal />;
  if (modalType === "order") return <OrderModal />;

  return null;
};

export default AppModals;
