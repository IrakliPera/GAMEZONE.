import { useState } from "react";
import { useLocation } from "react-router-dom";
import { ShoppingCart, Heart } from "lucide-react";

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

function Games({
  onAddToCart,
  favoriteIds,
  onToggleFavorite,
  searchQuery: externalSearchQuery,
  onSearchChange,
}: GamesProps) {
  const location = useLocation();
  const isGamesPage = location.pathname === "/games";

  const [localSearchQuery, setLocalSearchQuery] = useState("");

  const activeSearchQuery = externalSearchQuery ?? localSearchQuery;

  const handleSearchChange = (query: string) => {
    setLocalSearchQuery(query);
    onSearchChange?.(query);
  };

  // Преобразуем игру в Product для корзины и избранного
  const convertGameToProduct = (game: (typeof games)[number]): Product => ({
    id: 10000 + game.id,
    name: game.name,
    category: game.category,
    price: game.price,
    image: game.image,
    description: game.platform,
    rating: 0,
  });

  const handleAddGameToCart = (game: (typeof games)[number]) => {
    onAddToCart(convertGameToProduct(game));
  };

  const query = activeSearchQuery.trim().toLowerCase();

  const filteredGames = games.filter((game) => {
    return (
      game.name.toLowerCase().includes(query) ||
      game.category.toLowerCase().includes(query) ||
      game.platform.toLowerCase().includes(query)
    );
  });

  const handleResetSearch = () => {
    handleSearchChange("");
  };

  return (
    <section
      id="games"
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16"
    >
      {/* SECTION TITLE */}
      <div className="mb-8 sm:mb-10">
        <p className="mb-2 font-bold uppercase tracking-widest text-purple-500">
          Gamezone Collection
        </p>

        {isGamesPage ? (
          <h1 className="text-3xl font-black sm:text-4xl">Video Games</h1>
        ) : (
          <h2 className="text-3xl font-black sm:text-4xl">Popular Games</h2>
        )}

        <p className="mt-3 text-sm text-gray-400 sm:text-base">
          Discover the best games for your platform.
        </p>
      </div>

      {/* SEARCH */}
      <div className="mb-8">
        <SearchBar value={activeSearchQuery} onChange={handleSearchChange} />

        <p className="mt-2 text-xs text-gray-400">
          Search games by name, genre or platform.
        </p>
      </div>

      {/* RESULTS COUNT */}
      <p className="mb-6 text-sm text-gray-400">
        Found {filteredGames.length} games
      </p>

      {/* GAMES GRID */}
      {filteredGames.length > 0 ? (
        <div className="grid grid-cols-1 items-stretch gap-5 min-[480px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filteredGames.map((game) => {
            const gameId = 10000 + game.id;
            const isFavorite = favoriteIds.includes(gameId);

            return (
              <div
                key={game.id}
                className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5 transition hover:-translate-y-1 hover:border-purple-500"
              >
                {/* GAME IMAGE */}
                <div className="relative">
                  <img
                    src={game.image}
                    alt={`${game.name} video game cover`}
                    loading="lazy"
                    className="aspect-4/3 w-full object-cover"
                  />

                  {/* FAVORITE BUTTON */}
                  <button
                    type="button"
                    onClick={() => onToggleFavorite(gameId)}
                    aria-label={
                      isFavorite
                        ? `Remove ${game.name} from favorites`
                        : `Add ${game.name} to favorites`
                    }
                    aria-pressed={isFavorite}
                    className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white shadow-lg backdrop-blur-sm transition hover:scale-110 hover:bg-black/80"
                  >
                    <Heart
                      size={21}
                      className={
                        isFavorite ? "fill-red-500 text-red-500" : "text-white"
                      }
                    />
                  </button>
                </div>

                {/* GAME INFORMATION */}
                <div className="flex flex-1 flex-col p-4">
                  <span className="text-xs font-bold text-purple-400">
                    {game.category}
                  </span>

                  <h3 className="mt-2 line-clamp-2 min-h-14 text-lg font-bold">
                    {game.name}
                  </h3>

                  <p className="mt-2 min-h-5 text-sm text-gray-400">
                    {game.platform}
                  </p>

                  {/* PRICE + CART */}
                  <div className="mt-auto flex items-center justify-between pt-5">
                    <span className="text-xl font-black text-purple-400">
                      ${game.price.toFixed(2)}
                    </span>

                    <button
                      type="button"
                      onClick={() => handleAddGameToCart(game)}
                      aria-label={`Add ${game.name} to cart`}
                      className="rounded-lg bg-purple-600 p-3 text-white transition hover:bg-purple-700"
                    >
                      <ShoppingCart size={20} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl border border-white/10 bg-white/5 px-6 py-12 text-center">
          <h3 className="text-xl font-bold">No games found</h3>

          <p className="mt-2 text-gray-400">
            Try another game name, genre or platform.
          </p>

          <button
            type="button"
            onClick={handleResetSearch}
            className="mt-6 rounded-xl bg-purple-600 px-6 py-3 font-semibold text-white transition hover:bg-purple-700"
          >
            Clear Search
          </button>
        </div>
      )}
    </section>
  );
}

export default Games;
