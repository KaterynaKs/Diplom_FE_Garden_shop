import React from "react";
import { useNavigate } from "react-router-dom";
import Category from "../../components/categories/Category.jsx";
import NavigationMenu from "../../components/navigationMenu/NavigationMenu.jsx"; // импорт навигационного меню
import "./Categories.scss";
import "../../scss/index.scss";

const Categories = () => {
  const navigate = useNavigate();

  // Массив навигации — можно расширять или менять
  const breadcrumbs = [
    { label: "Main page", onClick: (nav) => nav("/") },
    { label: "Categories", onClick: (nav) => nav("/categories") },
  ];

  return (
    <div className="category__container__wraper container">
      <NavigationMenu breadcrumbs={breadcrumbs} isVisible={true} />

      <div className="category__container_cart">
        <Category />
      </div>
    </div>
  );
};

export default Categories;