import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCategories } from "../../store/features/categories/categoriesSlice";
import { Link } from "react-router-dom";
import "./Category.scss";
import "../../scss/index.scss";
import SceletonCategory from "../Sceletons/SceletonCategory";

 function Category() {

  const dispatch = useDispatch();
  const { list: categories, status } = useSelector((state) => state.categories);
 
  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchCategories());
    }
  }, [status, dispatch]);
 
  return (
    <div className="category-product">
      <h2>Categories</h2>
      <ul className="category-product__cart">
        {status === 'loading' ? (

          [...new Array(5)].map((_, index) => <SceletonCategory key={index} />)

        ) : (
          categories.map((cat) => (
            <li key={cat.id} className="category-product__cart__item">
              <Link to={`/categories/${cat.id}`} className="category-product__cart__link">
                <img
                  src={`${import.meta.env.VITE_API_URL}${cat.image}`}
                  alt={cat.title}
                  className="category-product__cart__img"
                />
                <p>{cat.title}</p>
              </Link>
            </li>
          ))
        )}
      </ul>
    </div>
  );
 } 

export default Category;

