import { useEffect, useState } from "react";

import {
  Gamepad2,
  ShoppingCart,
  Search,
  Heart,
  Menu,
  Sun,
  Moon,
} from "lucide-react";

import {
  Link,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from "react-router-dom";

import Home from "./pages/Home";
import Products from "./components/Products";
import Games from "./components/Games";
import Cart from "./components/Cart";
import Favorites from "./pages/Favorites";
import Checkout from "./pages/Checkout";

import { products } from "./data/products";
import { games } from "./data/games";

import type { Product } from "./types/Product";
import type { CartItem } from "./types/cart";

type Theme = "dark" | "light";

function App() {
  const location = useLocation();
  const navigate = useNavigate();

  // =====================================
  // CART
  // =====================================

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const savedCart = localStorage.getItem("gamezone-cart");

      if (!savedCart) return [];

      const parsedCart: unknown = JSON.parse(savedCart);

      return Array.isArray(parsedCart) ? (parsedCart as CartItem[]) : [];
    } catch (error) {
      console.error("Failed to load cart:", error);
      return [];
    }
  });

  // =====================================
  // FAVORITES
  // =====================================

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

  // =====================================
  // THEME
  // =====================================

  const [theme, setTheme] = useState<Theme>(() => {
    return localStorage.getItem("gamezone-theme") === "light"
      ? "light"
      : "dark";
  });

  // =====================================
  // UI STATES
  // =====================================

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // =====================================
  // SAVE THEME
  // =====================================

  useEffect(() => {
    localStorage.setItem("gamezone-theme", theme);
  }, [theme]);

  // =====================================
  // SAVE CART
  // =====================================

  useEffect(() => {
    localStorage.setItem("gamezone-cart", JSON.stringify(cart));
  }, [cart]);

  // =====================================
  // SAVE FAVORITES
  // =====================================

  useEffect(() => {
    localStorage.setItem("gamezone-favorites", JSON.stringify(favoriteIds));
  }, [favoriteIds]);

  // =====================================
  // SCROLL TO TOP / HASH
  // =====================================

  useEffect(() => {
    if (location.hash) {
      const element = document.getElementById(location.hash.slice(1));

      if (element) {
        element.scrollIntoView({
          behavior: "smooth",
        });

        return;
      }
    }

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [location.pathname, location.hash]);

  // =====================================
  // CLOSE MOBILE MENU
  // =====================================

  const handleNavigation = () => {
    setIsMenuOpen(false);
  };

  // =====================================
  // ADD TO CART
  // =====================================

  const handleAddToCart = (product: Product) => {
    setCart((previousCart) => {
      const existingProduct = previousCart.find(
        (item) => item.id === product.id,
      );

      if (existingProduct) {
        return previousCart.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item,
        );
      }

      return [
        ...previousCart,
        {
          ...product,
          quantity: 1,
        },
      ];
    });
  };

  // =====================================
  // INCREASE QUANTITY
  // =====================================

  const handleIncrease = (id: number) => {
    setCart((previousCart) =>
      previousCart.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item,
      ),
    );
  };

  // =====================================
  // DECREASE QUANTITY
  // =====================================

  const handleDecrease = (id: number) => {
    setCart((previousCart) =>
      previousCart
        .map((item) =>
          item.id === id
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  // =====================================
  // REMOVE FROM CART
  // =====================================

  const handleRemove = (id: number) => {
    setCart((previousCart) => previousCart.filter((item) => item.id !== id));
  };

  // =====================================
  // TOGGLE FAVORITES
  // =====================================

  const handleToggleFavorite = (id: number) => {
    setFavoriteIds((previousFavorites) =>
      previousFavorites.includes(id)
        ? previousFavorites.filter((favoriteId) => favoriteId !== id)
        : [...previousFavorites, id],
    );
  };

  // =====================================
  // REMOVE FROM FAVORITES
  // =====================================

  const handleRemoveFavorite = (id: number) => {
    setFavoriteIds((previousFavorites) =>
      previousFavorites.filter((favoriteId) => favoriteId !== id),
    );
  };

  // =====================================
  // CHECKOUT
  // =====================================

  const handleCheckout = () => {
    if (cart.length === 0) return;

    setIsCartOpen(false);
    navigate("/checkout");
  };

  // =====================================
  // COMPLETE ORDER
  // =====================================

  const handleOrderComplete = () => {
    setCart([]);
  };

  // =====================================
  // CART COUNTER
  // =====================================

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  // =====================================
  // FAVORITES: PRODUCTS + GAMES
  // =====================================

  const favoriteProducts: Product[] = [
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

  // =====================================
  // APP
  // =====================================

  return (
    <div
      data-theme={theme}
      className="gamezone-app min-h-screen w-full max-w-full overflow-x-clip bg-[#0b0b12] text-white"
    >
      {/* =====================================
          HEADER
      ===================================== */}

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
              onClick={() => setIsFavoritesOpen(true)}
              aria-label="Open favorites"
              className="relative shrink-0 transition hover:text-purple-400"
            >
              <Heart size={21} />

              {favoriteIds.length > 0 && (
                <span className="absolute -right-3 -top-3 flex h-5 w-5 items-center justify-center rounded-full bg-purple-600 text-xs text-white">
                  {favoriteIds.length}
                </span>
              )}
            </button>

            {/* CART */}

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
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

      {/* =====================================
          PAGE ROUTES
      ===================================== */}

      <main className="w-full min-w-0">
        <Routes>
          {/* HOME PAGE */}

          <Route
            path="/"
            element={
              <Home
                onAddToCart={handleAddToCart}
                favoriteIds={favoriteIds}
                onToggleFavorite={handleToggleFavorite}
              />
            }
          />

          {/* PRODUCTS PAGE */}

          <Route
            path="/products"
            element={
              <Products
                onAddToCart={handleAddToCart}
                favoriteIds={favoriteIds}
                onToggleFavorite={handleToggleFavorite}
              />
            }
          />

          {/* GAMES PAGE */}

          <Route
            path="/games"
            element={
              <Games
                onAddToCart={handleAddToCart}
                favoriteIds={favoriteIds}
                onToggleFavorite={handleToggleFavorite}
              />
            }
          />

          {/* CHECKOUT PAGE */}

          <Route
            path="/checkout"
            element={
              <Checkout items={cart} onOrderComplete={handleOrderComplete} />
            }
          />

          {/* 404 PAGE */}

          <Route
            path="*"
            element={
              <div className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
                <h1 className="text-5xl font-black text-purple-500">404</h1>

                <p className="mt-4 text-xl">Page not found</p>

                <Link
                  to="/"
                  onClick={handleNavigation}
                  className="mt-6 rounded-xl bg-purple-600 px-6 py-3 font-bold transition hover:bg-purple-700"
                >
                  Back to Home
                </Link>
              </div>
            }
          />
        </Routes>
      </main>

      {/* =====================================
          FOOTER
      ===================================== */}

      <footer className="w-full border-t border-white/10 bg-[#06060a]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
          {/* BRAND */}

          <div>
            <Link
              to="/"
              onClick={handleNavigation}
              className="inline-flex items-center gap-2"
            >
              <Gamepad2 size={28} className="text-purple-500" />

              <h2 className="text-2xl font-black">
                GAME<span className="text-purple-500">ZONE</span>
              </h2>
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-7 text-gray-400">
              Your ultimate destination for gaming equipment, consoles and video
              games.
            </p>
          </div>

          {/* QUICK LINKS */}

          <div>
            <h3 className="mb-4 font-bold">Quick Links</h3>

            <div className="flex flex-col gap-3 text-sm text-gray-400">
              <Link
                to="/"
                onClick={handleNavigation}
                className="hover:text-purple-400"
              >
                Home
              </Link>

              <Link
                to="/products"
                onClick={handleNavigation}
                className="hover:text-purple-400"
              >
                Products
              </Link>

              <Link
                to="/games"
                onClick={handleNavigation}
                className="hover:text-purple-400"
              >
                Games
              </Link>
            </div>
          </div>

          {/* CONTACT */}

          <div>
            <h3 className="mb-4 font-bold">Contact</h3>

            <p className="text-sm leading-7 text-gray-400">
              Email: support@gamezone.com
              <br />
              Location: Tbilisi, Georgia
            </p>
          </div>
        </div>

        <div className="border-t border-white/10 px-3 py-6 text-center text-sm text-gray-500">
          © 2026 GAMEZONE. All Rights Reserved.
        </div>
      </footer>

      {/* =====================================
          CART DRAWER
      ===================================== */}

      {isCartOpen && (
        <Cart
          items={cart}
          onClose={() => setIsCartOpen(false)}
          onIncrease={handleIncrease}
          onDecrease={handleDecrease}
          onRemove={handleRemove}
          onCheckout={handleCheckout}
        />
      )}

      {/* =====================================
          FAVORITES DRAWER
      ===================================== */}

      {isFavoritesOpen && (
        <Favorites
          items={favoriteProducts}
          onClose={() => setIsFavoritesOpen(false)}
          onRemove={handleRemoveFavorite}
          onAddToCart={handleAddToCart}
        />
      )}
    </div>
  );
}

export default App;
