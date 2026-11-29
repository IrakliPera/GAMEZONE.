import { useState } from "react";
import { useLocation } from "react-router-dom";

import { products } from "../data/products";
import type { Product } from "../types/Product";

import ProductCard from "./ProductCard";
import SearchBar from "./SearchBar";

interface ProductsProps {
  onAddToCart: (product: Product) => void;
  favoriteIds: number[];
  onToggleFavorite: (id: number) => void;
  selectedCategory?: string;
  onCategoryChange?: (category: string) => void;
  searchQuery?: string;
  onSearchChange?: (query: string) => void;
}

function Products({
  onAddToCart,
  favoriteIds,
  onToggleFavorite,
  selectedCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
}: ProductsProps) {
  const location = useLocation();

  // Проверяем, открыта ли отдельная страница Products
  const isProductsPage = location.pathname === "/products";

  // Локальные состояния для отдельной страницы
  const [localCategory, setLocalCategory] = useState("All");
  const [localSearchQuery, setLocalSearchQuery] = useState("");

  // Если передано общее состояние с Home, используем его
  const activeCategory = selectedCategory ?? localCategory;
  const activeSearchQuery = searchQuery ?? localSearchQuery;

  const categories = ["All", "Keyboards", "Mouse", "Headphones", "Monitors"];

  // Изменение категории
  const handleCategoryChange = (category: string) => {
    setLocalCategory(category);
    onCategoryChange?.(category);
  };

  // Изменение поиска
  const handleSearchChange = (query: string) => {
    setLocalSearchQuery(query);
    onSearchChange?.(query);
  };

  // Фильтрация товаров
  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      activeCategory === "All" || product.category === activeCategory;

    const query = activeSearchQuery.trim().toLowerCase();

    const matchesSearch =
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  // Сброс поиска и категории
  const handleResetFilters = () => {
    handleSearchChange("");
    handleCategoryChange("All");
  };

  return (
    <section
      id="products"
      className="mx-auto max-w-7xl scroll-mt-24 px-4 py-20 sm:px-6"
    >
      {/* SECTION TITLE */}
      <div className="mb-8">
        <p className="font-bold uppercase tracking-widest text-purple-500">
          Our Collection
        </p>

        {isProductsPage ? (
          <h1 className="mt-2 text-3xl font-black sm:text-4xl">
            Gaming Products & Accessories
          </h1>
        ) : (
          <h2 className="mt-2 text-3xl font-black sm:text-4xl">
            Featured Products
          </h2>
        )}
      </div>

      {/* SEARCH */}
      <div className="mb-8">
        <SearchBar value={activeSearchQuery} onChange={handleSearchChange} />

        <p className="mt-2 text-xs text-gray-400">
          Search gaming equipment and video games in one place.
        </p>
      </div>

      {/* CATEGORY FILTERS */}
      <div className="mb-10 flex flex-wrap gap-3">
        {categories.map((category) => (
          <button
            type="button"
            key={category}
            onClick={() => handleCategoryChange(category)}
            className={`rounded-xl px-5 py-3 font-semibold transition ${
              activeCategory === category
                ? "bg-purple-600 text-white"
                : "bg-[#20202c] text-gray-300 hover:bg-purple-700"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* RESULTS COUNT */}
      <p className="mb-6 text-sm text-gray-400">
        Found {filteredProducts.length} products
      </p>

      {/* PRODUCTS GRID */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 min-[480px]:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              isFavorite={favoriteIds.includes(product.id)}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-white/10 bg-[#151520] px-6 py-12 text-center">
          <h3 className="text-xl font-bold">No matching products found</h3>

          <p className="mt-2 text-gray-400">
            {activeSearchQuery
              ? "Your matching games, if any, will appear in the Games section below."
              : "Try selecting a different category."}
          </p>

          <button
            type="button"
            onClick={handleResetFilters}
            className="mt-6 rounded-xl bg-purple-600 px-6 py-3 font-semibold text-white transition hover:bg-purple-700"
          >
            Reset filters
          </button>
        </div>
      )}
    </section>
  );
}

export default Products;
