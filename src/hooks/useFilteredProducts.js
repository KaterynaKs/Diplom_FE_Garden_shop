import { useState, useMemo } from "react";

export function useFilteredProducts(products, initialFilters) {
  const [filters, setFilters] = useState(initialFilters);

  // Функция получения актуальной цены с учётом скидок и товара дня
  const getActualPrice = (product) => {
  if (product.isDealOfDay) {
    // Скидка ровно 50%
    return product.price * 0.5;
  }
  return product.discount_price ?? product.discont_price ?? product.price;
};

  // Фильтрация и сортировка с учётом актуальной цены
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        const price = getActualPrice(p);

        if (filters.discountOnly && !p.discount_price && !p.discont_price && !p.isDealOfDay)
          return false;
        if (filters.priceFrom && price < +filters.priceFrom) return false;
        if (filters.priceTo && price > +filters.priceTo) return false;
        return true;
      })
      .sort((a, b) => {
        const priceA = getActualPrice(a);
        const priceB = getActualPrice(b);

        if (filters.sortOrder === "asc") return priceA - priceB;
        if (filters.sortOrder === "desc") return priceB - priceA;
        if (filters.sortOrder === "az") return a.title.localeCompare(b.title);
        if (filters.sortOrder === "za") return b.title.localeCompare(a.title);
        return 0;
      });
  }, [products, filters]);

  return { filteredProducts, filters, setFilters };
}