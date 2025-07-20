import React from "react";
import { useNavigate } from "react-router-dom"; // импорт навигации
import Category from "../../components/categories/Category.jsx";
import "./Categories.scss";
import "../../scss/index.scss";

const Categories = () => {
  const navigate = useNavigate(); // инициализация навигатора

  return (
    <div className="category__container__wraper container">
      <div className="category__nav">
        <button
          className="back-link"
          onClick={() => navigate("/")} // переход на главную
        >
          Main page
        </button>
        <span className="category__connector__line"></span>
        <button
          className="back-link"
          onClick={() => navigate("/categories")} // остаётся на этой странице
        >
          Categories
        </button>
      </div>
      <div className="category__container_cart">
        <Category />
      </div>
    </div>
  );
};

export default Categories;
