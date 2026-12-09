import { useMemo } from "react";

import { products } from "../data/products";
import { games } from "../data/games";

import type { Product } from "../types/Product";

export function useFavoriteProducts(favoriteIds: number[]) {
  const favoriteProducts = useMemo<Product[]>(() => {
    return [
      ...products.filter((product) => favoriteIds.includes(product.id)),

      ...games
        .filter((game) => favoriteIds.includes(10000 + game.id))
        .map((game) => ({
          id: 10000 + game.id,
          name: game.name,
          category: game.category,
          price: game.price,
          image: game.image,
          description: game.platform,
          rating: 0,
        })),
    ];
  }, [favoriteIds]);

  return favoriteProducts;
}
