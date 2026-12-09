import { useState } from "react";
import type { Dispatch, SetStateAction } from "react";
import {
  Gamepad2,
  ShoppingCart,
  Search,
  Heart,
  Menu,
  Sun,
  Moon,
} from "lucide-react";

import { Link } from "react-router-dom";

export type Theme = "dark" | "light";

interface HeaderProps {
  theme: Theme;
  setTheme: Dispatch<SetStateAction<Theme>>;
  cartCount: number;
  favoriteCount: number;
  onOpenCart: () => void;
  onOpenFavorites: () => void;
}

function Header({
  theme,
  setTheme,
  cartCount,
  favoriteCount,
  onOpenCart,
  onOpenFavorites,
}: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleNavigation = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#0b0b12]/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-2 px-3 py-4 sm:gap-4 sm:px-6 sm:py-5">
        {/* LOGO */}
        <Link
          to="/"
          onClick={handleNavigation}
          className="flex min-w-0 shrink items-center gap-1.5 sm:gap-2"
        >
          <Gamepad2
            size={28}
            className="shrink-0 text-purple-500 sm:h-8 sm:w-8"
          />

          <span className="whitespace-nowrap text-lg font-black tracking-wide sm:text-2xl sm:tracking-wider">
            GAME<span className="text-purple-500">ZONE</span>
          </span>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-8 md:flex">
          <Link
            to="/"
            onClick={handleNavigation}
            className="transition hover:text-purple-400"
          >
            Home
          </Link>

          <Link
            to="/products"
            onClick={handleNavigation}
            className="transition hover:text-purple-400"
          >
            Products
          </Link>

          <Link
            to="/games"
            onClick={handleNavigation}
            className="transition hover:text-purple-400"
          >
            Games
          </Link>

          <Link
            to="/#categories"
            onClick={handleNavigation}
            className="transition hover:text-purple-400"
          >
            Categories
          </Link>
        </nav>

        {/* HEADER ACTIONS */}
        <div className="flex shrink-0 items-center gap-3 sm:gap-5">
          {/* THEME TOGGLE */}
          <button
            type="button"
            onClick={() =>
              setTheme((currentTheme) =>
                currentTheme === "dark" ? "light" : "dark",
              )
            }
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            className="shrink-0 rounded-lg border border-white/10 p-1.5 text-gray-300 transition hover:border-purple-500 hover:text-purple-400 sm:p-2"
          >
            {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
          </button>

          {/* SEARCH */}
          <Link
            to="/products"
            onClick={handleNavigation}
            aria-label="Go to product search"
            className="hidden text-gray-400 transition hover:text-purple-400 sm:block"
          >
            <Search size={22} />
          </Link>

          {/* FAVORITES */}
          <button
            type="button"
            onClick={onOpenFavorites}
            aria-label="Open favorites"
            className="relative shrink-0 transition hover:text-purple-400"
          >
            <Heart size={21} />

            {favoriteCount > 0 && (
              <span className="absolute -right-3 -top-3 flex h-5 w-5 items-center justify-center rounded-full bg-purple-600 text-xs text-white">
                {favoriteCount}
              </span>
            )}
          </button>

          {/* CART */}
          <button
            type="button"
            onClick={onOpenCart}
            aria-label="Open shopping cart"
            className="relative shrink-0 transition hover:text-purple-400"
          >
            <ShoppingCart size={21} />

            {cartCount > 0 && (
              <span className="absolute -right-3 -top-3 flex h-5 w-5 items-center justify-center rounded-full bg-purple-600 text-xs text-white">
                {cartCount}
              </span>
            )}
          </button>

          {/* MOBILE MENU */}
          <button
            type="button"
            onClick={() => setIsMenuOpen((previous) => !previous)}
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
            className="shrink-0 transition hover:text-purple-400 md:hidden"
          >
            <Menu size={22} />
          </button>
        </div>
      </div>

      {/* MOBILE NAVIGATION */}
      {isMenuOpen && (
        <nav className="flex flex-col gap-4 border-t border-white/10 px-4 py-5 text-gray-300 md:hidden">
          <Link to="/" onClick={handleNavigation}>
            Home
          </Link>

          <Link to="/products" onClick={handleNavigation}>
            Products
          </Link>

          <Link to="/games" onClick={handleNavigation}>
            Games
          </Link>

          <Link to="/#categories" onClick={handleNavigation}>
            Categories
          </Link>
        </nav>
      )}
    </header>
  );
}

export default Header;
