import { useEffect, useState } from "react";

export function useFavorites() {
  const [favoriteIds, setFavoriteIds] = useState<number[]>(() => {
    try {
      const savedFavorites = localStorage.getItem("gamezone-favorites");

      if (!savedFavorites) return [];

      const parsedFavorites: unknown = JSON.parse(savedFavorites);

      return Array.isArray(parsedFavorites)
        ? parsedFavorites.filter((id): id is number => typeof id === "number")
        : [];
    } catch (error) {
      console.error("Failed to load favorites:", error);
      return [];
    }
  });

  // Сохраняем избранное в LocalStorage
  useEffect(() => {
    localStorage.setItem("gamezone-favorites", JSON.stringify(favoriteIds));
  }, [favoriteIds]);

  // Добавление или удаление из избранного
  const toggleFavorite = (id: number) => {
    setFavoriteIds((previousFavorites) =>
      previousFavorites.includes(id)
        ? previousFavorites.filter((favoriteId) => favoriteId !== id)
        : [...previousFavorites, id],
    );
  };

  // Удаление из избранного
  const removeFavorite = (id: number) => {
    setFavoriteIds((previousFavorites) =>
      previousFavorites.filter((favoriteId) => favoriteId !== id),
    );
  };

  return {
    favoriteIds,
    toggleFavorite,
    removeFavorite,
  };
}
