import React from "react";
import MainBanner from "../../components/banner/MainBanner";
import CategoriesBanner from "../../components/categoriesBanner/CategoriesBanner";
import DiscountForm from "../../components/discountForm/DiscountForm"
import SaleBanner from "../../components/saleBanner/SaleBanner"

const Home = () => {
  return (
    <div>
      <MainBanner />
      <CategoriesBanner />
      <DiscountForm />
      <SaleBanner />
    </div> 
  );
};

export default Home;
