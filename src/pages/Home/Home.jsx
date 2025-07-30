import React from "react";
import MainBanner from "../../components/Banner/MainBanner";
import CategoriesBanner from "../../components/CategoriesBanner/CategoriesBanner";
import DiscountForm from "../../components/DiscountForm/DiscountForm"
import SaleBanner from "../../components/SaleBanner/SaleBanner"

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
