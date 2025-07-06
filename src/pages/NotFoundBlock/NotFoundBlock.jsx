import React from "react";
import { Link } from "react-router-dom";
import cactus from "../../assets/images/cactus.svg";
import number from "../../assets/images/4.svg";
import "./NotFound.scss";

const NotFoundBlock = () => {
  return (
     <section className="error-page">
         <div className="error-page__wrapper">
           <div className="container error-page__container">
             <div className="error-page__number">
               <img src={number} alt="4" className="error-page__digit" />
               <img
                 src={cactus}
                 alt="cactus"
                 className="error-page__digit"
               />
               <img src={number} alt="4" className="error-page__digit" />
             </div>
             <div className="error-page__content">
               <h1 className="error-page__title">Page Not Found</h1>
               <p className="error-page__text">
                 We are sorry, the page you requested could not be found.<br />
                 Please go back to the homepage.
               </p>
               <div className="error-page__button--wrapper">
                 <Link to= "/" className="error-page__button">Go Home</Link>
               </div>
             </div>
           </div>
         </div>
       </section>
  );
};

export default NotFoundBlock;
