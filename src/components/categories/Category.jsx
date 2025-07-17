import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCategories } from "../../store/features/categories/categoriesSlice";
import { Link } from "react-router-dom";
import "./Category.scss";
import "../../scss/index.scss";
import Sceleton from "../sceletons/SceletonCategory";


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

          [...new Array(5)].map((_, index) => <Sceleton key={index} />)


            /*   ...spread превращает пустой массив из слотов в обычный массив из undefined, который можно перебирать. 
          */

        ) : (
          categories.map((cat) => (
            <li key={cat.id} className="category-product__cart__item">
              <Link to={`/categories/${cat.id}`} className="category-product__cart__link">
                <img
                  src={`http://localhost:3333${cat.image}`}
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

