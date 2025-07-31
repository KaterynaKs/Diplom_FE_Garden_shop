import React from "react";
import { useNavigate } from "react-router-dom";
import Category from "../../components/Category/Category";
import NavigationMenu from "../../components/NavigationMenu/NavigationMenu";
import "./Categories.scss";
import "../../scss/index.scss";
import { useMediaQuery } from "react-responsive";

const Categories = () => {
  const navigate = useNavigate();

  const isTabletOrSmaller = useMediaQuery({ query: "(max-width: 768px)" });

  const breadcrumbs = [
    { label: "Main page", onClick: () => navigate("/") },
    { label: <span className="breadcrumb-active">Categories</span> },
  ];

  return (
    <div className="category__container__wraper container">
      {!isTabletOrSmaller && (
        <NavigationMenu breadcrumbs={breadcrumbs} isVisible={true} />
      )}
      <div className="category__container_cart">
        <Category />
      </div>
    </div>
  );
};

export default Categories;