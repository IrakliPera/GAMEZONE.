import { useState } from "react";
import { useLocation } from "react-router-dom";
import { ShoppingCart, Heart, ChevronLeft, ChevronRight } from "lucide-react";

import { games } from "../data/games";
import type { Product } from "../types/Product";
import SearchBar from "./SearchBar";

interface GamesProps {
  onAddToCart: (product: Product) => void;
  favoriteIds: number[];
  onToggleFavorite: (id: number) => void;
  searchQuery?: string;
  onSearchChange?: (query: string) => void;
}

const ITEMS_PER_PAGE = 4;

export default function Games({
  onAddToCart,
  favoriteIds,
  onToggleFavorite,
  searchQuery = "",
  onSearchChange,
}: GamesProps) {
  const location = useLocation();
  const isGamesPage = location.pathname === "/games";

  const [pagination, setPagination] = useState({
    filter: searchQuery.trim().toLowerCase(),
    page: 1,
  });

  const filterKey = searchQuery.trim().toLowerCase();

  const currentPage = pagination.filter === filterKey ? pagination.page : 1;

  // CONVERT GAME TO PRODUCT
  const convertGameToProduct = (game: (typeof games)[number]): Product => ({
    id: 10000 + game.id,
    name: game.name,
    category: game.category,
    price: game.price,
    image: game.image,
    description: game.platform,
    rating: 0,
  });

  const handleAddToCart = (game: (typeof games)[number]) => {
    onAddToCart(convertGameToProduct(game));
  };

  // FILTER GAMES
  const filteredGames = games.filter((game) => {
    return (
      game.name.toLowerCase().includes(filterKey) ||
      game.category.toLowerCase().includes(filterKey) ||
      game.platform.toLowerCase().includes(filterKey)
    );
  });

  // PAGINATION
  const totalPages = Math.ceil(filteredGames.length / ITEMS_PER_PAGE);

  const currentGames = filteredGames.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  const changePage = (page: number) => {
    if (page < 1 || page > totalPages) return;

    setPagination({
      filter: filterKey,
      page,
    });

    document.getElementById("games")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section
      id="games"
      className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8"
    >
      {/* HEADER */}
      <div className="mb-6 flex items-center justify-between gap-3">
        <div>
          <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.2em] text-purple-500">
            Gamezone Collection
          </p>

          <h2 className="text-2xl font-black text-gray-900 dark:text-white sm:text-3xl">
            {isGamesPage ? (
              "Video Games"
            ) : (
              <>
                Popular{" "}
                <span className="bg-linear-to-r from-red-500 to-purple-500 bg-clip-text text-transparent">
                  Games
                </span>
              </>
            )}
          </h2>

          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
            Discover the best games for your platform.
          </p>
        </div>

        <span className="shrink-0 rounded-lg border border-purple-500/20 bg-purple-500/10 px-3 py-2 text-xs font-bold text-purple-500">
          {filteredGames.length} Games
        </span>
      </div>

      {/* SEARCH */}
      <div className="mb-6">
        <SearchBar
          value={searchQuery}
          onChange={(value) => onSearchChange?.(value)}
        />

        <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
          Search by game name, genre or platform.
        </p>
      </div>

      {/* GAME CARDS */}
      {currentGames.length > 0 ? (
        <>
          <div className="grid grid-cols-2 gap-5 p-2 sm:grid-cols-3 lg:grid-cols-4">
            {currentGames.map((game) => {
              const gameId = 10000 + game.id;
              const isFavorite = favoriteIds.includes(gameId);

              return (
                <div
                  key={game.id}
                  className="group flex h-full flex-col overflow-hidden rounded-xl border border-gray-200 bg-white transition hover:-translate-y-1 hover:border-purple-500 dark:border-white/10 dark:bg-[#15151f]"
                >
                  {/* IMAGE */}
                  <div className="relative overflow-hidden bg-gray-100 dark:bg-[#20202c]">
                    <img
                      src={game.image}
                      alt={`${game.name} video game cover`}
                      loading="lazy"
                      decoding="async"
                      className="aspect-4/3 w-full object-cover transition duration-300 group-hover:scale-105"
                    />

                    {/* FAVORITES */}
                    <button
                      type="button"
                      onClick={() => onToggleFavorite(gameId)}
                      aria-label={
                        isFavorite
                          ? `Remove ${game.name} from favorites`
                          : `Add ${game.name} to favorites`
                      }
                      aria-pressed={isFavorite}
                      className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-sm transition hover:scale-110"
                    >
                      <Heart
                        size={18}
                        className={
                          isFavorite
                            ? "fill-red-500 text-red-500"
                            : "text-white"
                        }
                      />
                    </button>
                  </div>

                  {/* INFORMATION */}
                  <div className="flex flex-1 flex-col p-3 sm:p-4">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-purple-500">
                      {game.category}
                    </span>

                    <h3 className="mt-2 line-clamp-2 min-h-12 text-sm font-bold text-gray-900 dark:text-white sm:text-base">
                      {game.name}
                    </h3>

                    <p className="mt-2 min-h-5 text-xs text-gray-500 dark:text-gray-400">
                      {game.platform}
                    </p>

                    {/* PRICE + CART */}
                    <div className="mt-auto flex items-center justify-between gap-2 pt-4">
                      <span className="text-base font-black text-purple-600 dark:text-purple-400 sm:text-lg">
                        ${game.price.toFixed(2)}
                      </span>

                      <button
                        type="button"
                        onClick={() => handleAddToCart(game)}
                        aria-label={`Add ${game.name} to cart`}
                        className="rounded-lg bg-linear-to-r from-red-500 to-purple-600 p-2.5 text-white shadow-lg shadow-purple-500/20 transition hover:scale-105"
                      >
                        <ShoppingCart size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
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

          {totalPages > 1 && (
            <p className="mt-3 text-center text-xs text-gray-500 dark:text-gray-400">
              Page {currentPage} of {totalPages}
            </p>
          )}
        </>
      ) : (
        <div className="rounded-xl border border-gray-200 bg-gray-50 py-10 text-center dark:border-white/10 dark:bg-[#15151f]">
          <h3 className="font-bold text-gray-900 dark:text-white">
            No games found
          </h3>

          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
            Try another game name, genre or platform.
          </p>

          <button
            type="button"
            onClick={() => onSearchChange?.("")}
            className="mt-5 rounded-lg bg-linear-to-r from-red-500 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:scale-105"
          >
            Clear Search
          </button>
        </div>
      )}
    </section>
  );
}
