import React, { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCategories } from '../../store/features/categories/categoriesSlice';
import { Link, useNavigate } from 'react-router-dom';
import './CategoriesBanner.scss';

const CategoriesBanner = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  //список категорий и статус загрузки
  const { list: categories, status, error } = useSelector((state) => state.categories);

  //запрашиваем категории
  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchCategories());
    }
  }, [dispatch, status]);

  const randomCategories = useMemo(() => {
    if (Array.isArray(categories)) {
      return categories
        .slice()             // копия массива
        .sort(() => 0.5 - Math.random())
        .slice(0, 4);
    }
    return [];
  }, [categories]);

  if (status === 'loading') return <p>Loading...</p>;
  if (status === 'failed') return <p>Error: {error}</p>;

  return (
    <section className="categories">
      <div className="categories__header">
        <h2>Categories</h2>
        <div className="categories__line"></div>
        <button
          className="categories__button"
          onClick={() => navigate('/categories')}
        >
          All categories
        </button>
      </div>

      <div className="categories__grid">
        {randomCategories.length > 0 ? (
          randomCategories.map((category) => (
            <Link 
              key={category.id}
              to={`/categories/${category.id}`}
              className="categories__card__image"
            >
              <div
                className="categories__card__image"
                style={{
                  backgroundImage: category.image
                    ? `url(${import.meta.env.VITE_API_URL}${category.image})`
                    : 'none',
                }} 
              />
              <div className="categories__card__title">{category.title}</div>
            </Link>
          ))
        ) : (
          <p>No categories found.</p>
        )}
      </div>
    </section>
  );
};

export default CategoriesBanner;