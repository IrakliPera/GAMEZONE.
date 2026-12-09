import { useState } from "react";

export function useUIState() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  const openFavorites = () => setIsFavoritesOpen(true);
  const closeFavorites = () => setIsFavoritesOpen(false);

  return {
    isCartOpen,
    isFavoritesOpen,
    openCart,
    closeCart,
    openFavorites,
    closeFavorites,
  };
}
