import { useState } from "react";
import { Route, Routes } from "react-router-dom";

// LAYOUT
import MainLayout from "./layouts/MainLayout";

// PAGES
import Home from "./pages/Home";
import Checkout from "./pages/Checkout";
import NotFound from "./pages/NotFound";

// COMPONENTS
import Products from "./components/Products";
import Games from "./components/Games";

// CONTEXT
import { CartProvider } from "./context/CartProvider";
import { useCart } from "./context/useCart";
import { ThemeProvider } from "./context/ThemeProvider";
import { useTheme } from "./context/useTheme";

// HOOKS
import { useFavorites } from "./hooks/useFavorites";
import { useUIState } from "./hooks/useUIState";
import { useScrollToTop } from "./hooks/useScrollToTop";
import { useFavoriteProducts } from "./hooks/useFavoriteProducts";
import { useCheckout } from "./hooks/useCheckout";
import { useCatalogFilters } from "./hooks/useCatalogFilters";

function AppContent() {
  // SCROLL
  useScrollToTop();

  // CART
  const { cart, cartCount, addToCart, increase, decrease, remove, clearCart } =
    useCart();

  // FAVORITES
  const { favoriteIds, toggleFavorite, removeFavorite } = useFavorites();

  // THEME
  const { theme, setTheme } = useTheme();

  // UI STATE
  const {
    isCartOpen,
    isFavoritesOpen,
    openCart,
    closeCart,
    openFavorites,
    closeFavorites,
  } = useUIState();

  // PRODUCTS FILTERS
  const { selectedCategory, setSelectedCategory } = useCatalogFilters();

  // INDEPENDENT SEARCH
  const [productSearchQuery, setProductSearchQuery] = useState("");
  const [gameSearchQuery, setGameSearchQuery] = useState("");

  // FAVORITE PRODUCTS AND GAMES
  const favoriteProducts = useFavoriteProducts(favoriteIds);

  // CHECKOUT
  const { handleCheckout, handleOrderComplete } = useCheckout({
    cartLength: cart.length,
    onCloseCart: closeCart,
    onClearCart: clearCart,
  });

  return (
    <Routes>
      <Route
        element={
          <MainLayout
            theme={theme}
            setTheme={setTheme}
            cart={cart}
            favoriteProducts={favoriteProducts}
            cartCount={cartCount}
            favoriteCount={favoriteIds.length}
            isCartOpen={isCartOpen}
            isFavoritesOpen={isFavoritesOpen}
            onOpenCart={openCart}
            onOpenFavorites={openFavorites}
            onCloseCart={closeCart}
            onCloseFavorites={closeFavorites}
            onIncrease={increase}
            onDecrease={decrease}
            onRemove={remove}
            onRemoveFavorite={removeFavorite}
            onAddToCart={addToCart}
            onCheckout={handleCheckout}
          />
        }
      >
        {/* HOME */}
        <Route
          path="/"
          element={
            <Home
              onAddToCart={addToCart}
              favoriteIds={favoriteIds}
              onToggleFavorite={toggleFavorite}
            />
          }
        />

        {/* PRODUCTS */}
        <Route
          path="/products"
          element={
            <Products
              onAddToCart={addToCart}
              favoriteIds={favoriteIds}
              onToggleFavorite={toggleFavorite}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              searchQuery={productSearchQuery}
              onSearchChange={setProductSearchQuery}
            />
          }
        />

        {/* GAMES */}
        <Route
          path="/games"
          element={
            <Games
              onAddToCart={addToCart}
              favoriteIds={favoriteIds}
              onToggleFavorite={toggleFavorite}
              searchQuery={gameSearchQuery}
              onSearchChange={setGameSearchQuery}
            />
          }
        />

        {/* CHECKOUT */}
        <Route
          path="/checkout"
          element={
            <Checkout items={cart} onOrderComplete={handleOrderComplete} />
          }
        />

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

function App() {
  return (
    <ThemeProvider>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </ThemeProvider>
  );
}

export default App;
