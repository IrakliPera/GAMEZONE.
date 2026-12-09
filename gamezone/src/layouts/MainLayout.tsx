import { Outlet } from "react-router-dom";

import Header from "../components/Header";
import Footer from "../components/Footer";
import Cart from "../pages/Cart";
import Favorites from "../pages/Favorites";

import type { Theme } from "../components/Header";
import type { Product } from "../types/Product";
import type { CartItem } from "../types/cart";

interface MainLayoutProps {
  theme: Theme;
  setTheme: React.Dispatch<React.SetStateAction<Theme>>;

  cart: CartItem[];
  favoriteProducts: Product[];

  cartCount: number;
  favoriteCount: number;

  isCartOpen: boolean;
  isFavoritesOpen: boolean;

  onOpenCart: () => void;
  onOpenFavorites: () => void;

  onCloseCart: () => void;
  onCloseFavorites: () => void;

  onIncrease: (id: number) => void;
  onDecrease: (id: number) => void;
  onRemove: (id: number) => void;

  onRemoveFavorite: (id: number) => void;
  onAddToCart: (product: Product) => void;

  onCheckout: () => void;
}

function MainLayout({
  theme,
  setTheme,

  cart,
  favoriteProducts,

  cartCount,
  favoriteCount,

  isCartOpen,
  isFavoritesOpen,

  onOpenCart,
  onOpenFavorites,

  onCloseCart,
  onCloseFavorites,

  onIncrease,
  onDecrease,
  onRemove,

  onRemoveFavorite,
  onAddToCart,

  onCheckout,
}: MainLayoutProps) {
  return (
    <div
      data-theme={theme}
      className="gamezone-app min-h-screen w-full max-w-full overflow-x-clip bg-[#0b0b12] text-white"
    >
      {/* HEADER */}
      <Header
        theme={theme}
        setTheme={setTheme}
        cartCount={cartCount}
        favoriteCount={favoriteCount}
        onOpenCart={onOpenCart}
        onOpenFavorites={onOpenFavorites}
      />

      {/* PAGE CONTENT */}
      <main className="w-full min-w-0">
        <Outlet />
      </main>

      {/* FOOTER */}
      <Footer />

      {/* CART DRAWER */}
      {isCartOpen && (
        <Cart
          items={cart}
          onClose={onCloseCart}
          onIncrease={onIncrease}
          onDecrease={onDecrease}
          onRemove={onRemove}
          onCheckout={onCheckout}
        />
      )}

      {/* FAVORITES DRAWER */}
      {isFavoritesOpen && (
        <Favorites
          items={favoriteProducts}
          onClose={onCloseFavorites}
          onRemove={onRemoveFavorite}
          onAddToCart={onAddToCart}
        />
      )}
    </div>
  );
}

export default MainLayout;
