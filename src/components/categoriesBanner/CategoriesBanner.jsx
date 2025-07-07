import React, { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCategories } from '../../features/categories/categoriesSlice';
import { Link } from 'react-router-dom';
import './CategoriesBanner.scss';

const CategoriesBanner = () => {
  const dispatch = useDispatch();
  const { list: categories, status, error } = useSelector((state) => state.categories);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchCategories());
    }
  }, [dispatch, status]); 

  const randomCategories = useMemo(() => {
  if (Array.isArray(categories)) {
    return categories
      .slice()
      .sort(() => 0.5 - Math.random())
      .slice(0, 4);
  }
  return [];
}, [categories]);

  if (status === 'loading') return <p>Loading...</p>;
  if (status === 'failed') return <p>Error: {error}</p>;

  return (
    <div className='container'>
      <section className="categories">
        <div className="categories-header">
          <h2>Categories</h2>
          <div className="line"></div>
          <button
            className="all-categories"
            onClick={() => navigate('/categories')}
          >
            All categories
          </button>
        </div>

        <div className="categories-grid">
          {randomCategories.length > 0 ? (
            randomCategories.map((category) => (
              <Link to={`/categories/${category.id}`} 
                className="category-card" 
                key={category.id}
              >
                <div
                  className="category-image"
                  style={{
                    backgroundImage: category.image
                      ? `url(http://localhost:3333${category.image})`
                      : 'none',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }}
                />
                <div className="category-title">{category.title}</div>
              </Link>
            ))
          ) : (
            <p>No categories found.</p>
          )}
        </div>
      </section>
    </div>
  );
};

export default CategoriesBanner;