import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0); // при смене маршрута прокручиваем вверх
  }, [pathname]);

  return null;
};

export default ScrollToTop;