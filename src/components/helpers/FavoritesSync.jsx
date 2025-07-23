import { useSelector } from 'react-redux';
import { useEffect } from 'react';

const FavoritesSync = () => {
  const favorites = useSelector((state) => state.favorites.items);

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  return null; // компонент ничего не рендерит
};

export default FavoritesSync;