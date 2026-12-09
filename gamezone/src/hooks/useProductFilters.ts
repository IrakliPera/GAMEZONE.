import { useMemo } from "react";

import { products } from "../data/products";

export type ProductSortOption =
  | "default"
  | "price-asc"
  | "price-desc"
  | "name-asc"
  | "name-desc"
  | "rating-desc";

export function useProductFilters(
  selectedCategory: string,
  searchQuery: string,
  minPrice: string,
  maxPrice: string,
  sortOption: ProductSortOption,
) {
  const categories = useMemo(() => {
    return ["All", ...new Set(products.map((product) => product.category))];
  }, []);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const min = minPrice.trim() === "" ? null : Number(minPrice);
    const max = maxPrice.trim() === "" ? null : Number(maxPrice);

    const filtered = products.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;

      const matchesSearch =
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query);

      const matchesMinPrice = min === null || product.price >= min;

      const matchesMaxPrice = max === null || product.price <= max;

      return (
        matchesCategory && matchesSearch && matchesMinPrice && matchesMaxPrice
      );
    });

    switch (sortOption) {
      case "price-asc":
        filtered.sort((a, b) => a.price - b.price);
        break;

      case "price-desc":
        filtered.sort((a, b) => b.price - a.price);
        break;

      case "name-asc":
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;

      case "name-desc":
        filtered.sort((a, b) => b.name.localeCompare(a.name));
        break;

      case "rating-desc":
        filtered.sort((a, b) => b.rating - a.rating);
        break;

      default:
        break;
    }

    return filtered;
  }, [selectedCategory, searchQuery, minPrice, maxPrice, sortOption]);

  return {
    categories,
    filteredProducts,
  };
}
