import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import ProductCard from "./ProductCard";
import SearchBar from "./SearchBar";

import { useProductFilters } from "../hooks/useProductFilters";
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
  const [pagination, setPagination] = useState({
    filter: `${selectedCategory}|${searchQuery}`,
    page: 1,
  });

  const filterKey = `${selectedCategory}|${searchQuery}`;

  const currentPage = pagination.filter === filterKey ? pagination.page : 1;

  const changePage = (page: number) => {
    setPagination({
      filter: filterKey,
      page,
    });
  };

  // PRODUCT FILTERS
  const { categories, filteredProducts } = useProductFilters(
    selectedCategory,
    searchQuery,
  );

  // PAGINATION
  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);

  const currentProducts = filteredProducts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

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

      {/* PRODUCTS */}
      {currentProducts.length > 0 ? (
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
            Try another search or category.
          </p>
        </div>
      )}
    </section>
  );
}
