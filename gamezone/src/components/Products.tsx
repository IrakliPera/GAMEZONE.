import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal,
  ArrowUpDown,
  RotateCcw,
} from "lucide-react";

import ProductCard from "./ProductCard";
import SearchBar from "./SearchBar";

import {
  useProductFilters,
  type ProductSortOption,
} from "../hooks/useProductFilters";

import type { Product } from "../types/Product";

interface ProductsProps {
  onAddToCart: (product: Product) => void;
  favoriteIds: number[];
  onToggleFavorite: (id: number) => void;
  selectedCategory?: string;
  onCategoryChange?: (category: string) => void;
  searchQuery?: string;
  onSearchChange?: (query: string) => void;
}

const ITEMS_PER_PAGE = 4;

export default function Products({
  onAddToCart,
  favoriteIds,
  onToggleFavorite,
  selectedCategory = "All",
  onCategoryChange,
  searchQuery = "",
  onSearchChange,
}: ProductsProps) {
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const [sortOption, setSortOption] = useState<ProductSortOption>("default");

  const [pagination, setPagination] = useState({
    filter: "",
    page: 1,
  });

  const filterKey = [
    selectedCategory,
    searchQuery,
    minPrice,
    maxPrice,
    sortOption,
  ].join("|");

  const currentPage = pagination.filter === filterKey ? pagination.page : 1;

  const changePage = (page: number) => {
    setPagination({
      filter: filterKey,
      page,
    });
  };

  const { categories, filteredProducts } = useProductFilters(
    selectedCategory,
    searchQuery,
    minPrice,
    maxPrice,
    sortOption,
  );

  const invalidPriceRange =
    minPrice !== "" && maxPrice !== "" && Number(minPrice) > Number(maxPrice);

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);

  const currentProducts = filteredProducts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  const resetFilters = () => {
    setMinPrice("");
    setMaxPrice("");
    setSortOption("default");
    onSearchChange?.("");
    onCategoryChange?.("All");
  };

  return (
    <section
      id="products"
      className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8"
    >
      {/* HEADER */}
      <div className="mb-6 flex items-center justify-between gap-3">
        <div>
          <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.2em] text-purple-500">
            Gaming accessories
          </p>

          <h2 className="text-2xl font-black text-gray-900 dark:text-white sm:text-3xl">
            Our{" "}
            <span className="bg-linear-to-r from-red-500 to-purple-500 bg-clip-text text-transparent">
              Products
            </span>
          </h2>

          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
            Find the best equipment for your setup.
          </p>
        </div>

        <span className="shrink-0 rounded-lg border border-purple-500/20 bg-purple-500/10 px-3 py-2 text-xs font-bold text-purple-500">
          {filteredProducts.length} Products
        </span>
      </div>

      {/* SEARCH */}
      <div className="mb-6">
        <SearchBar
          value={searchQuery}
          onChange={(value) => onSearchChange?.(value)}
        />

        <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
          Search by product name, category or description.
        </p>
      </div>

      {/* CATEGORIES */}
      <div className="mb-6 flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => onCategoryChange?.(category)}
            className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
              selectedCategory === category
                ? "bg-linear-to-r from-red-500 to-purple-600 text-white shadow-lg shadow-purple-500/20"
                : "border border-gray-200 text-gray-700 hover:border-purple-500 hover:text-purple-500 dark:border-white/10 dark:text-gray-300"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* SORTING AND PRICE FILTER */}
      <div className="mb-7 rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-white/10 dark:bg-[#151520]">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <SlidersHorizontal size={18} className="text-purple-500" />

            <h3 className="font-bold text-gray-900 dark:text-white">
              Filters & Sorting
            </h3>
          </div>

          <button
            type="button"
            onClick={resetFilters}
            className="flex items-center gap-2 text-xs font-semibold text-purple-500 transition hover:text-purple-400"
          >
            <RotateCcw size={14} />
            Reset filters
          </button>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {/* PRICE FILTER */}
          <div>
            <label className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-800 dark:text-gray-200">
              <span className="text-purple-500">$</span>
              Price Range
            </label>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="min-price"
                  className="mb-1 block text-xs text-gray-500 dark:text-gray-400"
                >
                  Minimum Price
                </label>

                <input
                  id="min-price"
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="Min $"
                  value={minPrice}
                  onChange={(event) => setMinPrice(event.target.value)}
                  className="w-full rounded-lg border border-gray-200 bg-white px-3 py-3 text-sm text-gray-900 outline-none transition focus:border-purple-500 dark:border-white/10 dark:bg-[#09090f] dark:text-white"
                />
              </div>

              <div>
                <label
                  htmlFor="max-price"
                  className="mb-1 block text-xs text-gray-500 dark:text-gray-400"
                >
                  Maximum Price
                </label>

                <input
                  id="max-price"
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="Max $"
                  value={maxPrice}
                  onChange={(event) => setMaxPrice(event.target.value)}
                  className="w-full rounded-lg border border-gray-200 bg-white px-3 py-3 text-sm text-gray-900 outline-none transition focus:border-purple-500 dark:border-white/10 dark:bg-[#09090f] dark:text-white"
                />
              </div>
            </div>
          </div>

          {/* SORTING */}
          <div>
            <label
              htmlFor="product-sort"
              className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-800 dark:text-gray-200"
            >
              <ArrowUpDown size={17} className="text-purple-500" />
              Sort Products
            </label>

            <select
              id="product-sort"
              value={sortOption}
              onChange={(event) =>
                setSortOption(event.target.value as ProductSortOption)
              }
              className="w-full rounded-lg border border-gray-200 bg-white px-3 py-3 text-sm text-gray-900 outline-none transition focus:border-purple-500 dark:border-white/10 dark:bg-[#09090f] dark:text-white"
            >
              <option value="default">Default</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name-asc">Name: A to Z</option>
              <option value="name-desc">Name: Z to A</option>
              <option value="rating-desc">Highest Rated</option>
            </select>
          </div>
        </div>

        {invalidPriceRange && (
          <p className="mt-3 text-xs font-medium text-red-500">
            Minimum price cannot be greater than maximum price.
          </p>
        )}
      </div>

      {/* PRODUCTS */}
      {!invalidPriceRange && currentProducts.length > 0 ? (
        <>
          <div className="grid grid-cols-2 gap-5 p-2 sm:grid-cols-3 lg:grid-cols-4">
            {currentProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
                isFavorite={favoriteIds.includes(product.id)}
                onToggleFavorite={onToggleFavorite}
              />
            ))}
          </div>

          {/* PAGINATION */}
          {totalPages > 1 && (
            <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => changePage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="flex h-9 items-center gap-1 rounded-lg border border-gray-200 px-3 text-sm font-semibold text-gray-700 transition hover:border-purple-500 hover:text-purple-500 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/10 dark:text-gray-300"
              >
                <ChevronLeft size={16} />
                Previous
              </button>

              {Array.from({ length: totalPages }, (_, index) => index + 1).map(
                (page) => (
                  <button
                    key={page}
                    type="button"
                    onClick={() => changePage(page)}
                    aria-current={currentPage === page ? "page" : undefined}
                    className={`h-9 min-w-9 rounded-lg px-3 text-sm font-bold transition ${
                      currentPage === page
                        ? "bg-linear-to-r from-red-500 to-purple-600 text-white shadow-lg shadow-purple-500/20"
                        : "border border-gray-200 text-gray-700 hover:border-purple-500 hover:text-purple-500 dark:border-white/10 dark:text-gray-300"
                    }`}
                  >
                    {page}
                  </button>
                ),
              )}

              <button
                type="button"
                onClick={() =>
                  changePage(Math.min(totalPages, currentPage + 1))
                }
                disabled={currentPage === totalPages}
                className="flex h-9 items-center gap-1 rounded-lg border border-gray-200 px-3 text-sm font-semibold text-gray-700 transition hover:border-purple-500 hover:text-purple-500 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/10 dark:text-gray-300"
              >
                Next
                <ChevronRight size={16} />
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="rounded-xl border border-gray-200 bg-gray-50 py-10 text-center dark:border-white/10 dark:bg-[#15151f]">
          <h3 className="font-bold text-gray-900 dark:text-white">
            No products found
          </h3>

          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
            Try changing your search or filters.
          </p>
        </div>
      )}
    </section>
  );
}
