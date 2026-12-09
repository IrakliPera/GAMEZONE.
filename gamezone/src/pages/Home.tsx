import {
  ArrowRight,
  Headphones,
  Keyboard,
  Monitor,
  Mouse,
  Zap,
} from "lucide-react";
import { useState } from "react";

import Games from "../components/Games";
import Products from "../components/Products";
import type { Product } from "../types/Product";

interface HomeProps {
  onAddToCart: (product: Product) => void;
  favoriteIds: number[];
  onToggleFavorite: (id: number) => void;
}

function Home({ onAddToCart, favoriteIds, onToggleFavorite }: HomeProps) {
  const [selectedCategory, setSelectedCategory] = useState("All");

  // INDEPENDENT SEARCH
  const [productSearchQuery, setProductSearchQuery] = useState("");
  const [gameSearchQuery, setGameSearchQuery] = useState("");

  const categories = [
    { name: "Keyboards", icon: Keyboard },
    { name: "Mouse", icon: Mouse },
    { name: "Headphones", icon: Headphones },
    { name: "Monitors", icon: Monitor },
  ];

  // CATEGORY SELECTION
  const handleCategoryClick = (category: string) => {
    setSelectedCategory(category);

    document.getElementById("products")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <>
      {/* HERO */}
      <section
        id="home"
        className="relative flex min-h-170 items-center overflow-hidden"
      >
        <img
          src="https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=1600"
          alt="Gaming setup with computer and gaming equipment"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        <div className="absolute inset-0 bg-linear-to-r from-[#0b0b12] via-[#0b0b12]/85 to-[#0b0b12]/40" />

        <div className="absolute inset-0 bg-linear-to-t from-[#0b0b12] via-transparent to-[#0b0b12]/30" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-2 backdrop-blur-sm">
              <Zap size={16} className="text-purple-400" />

              <span className="text-sm font-semibold text-purple-400">
                NEXT LEVEL GAMING
              </span>
            </div>

            <h1 className="text-5xl font-black leading-tight md:text-7xl lg:text-8xl">
              LEVEL UP
              <span className="block text-purple-500">YOUR GAME</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-gray-300">
              Discover premium gaming equipment, powerful PCs, consoles and your
              favorite video games. Upgrade your setup and play without limits.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#products"
                className="flex items-center gap-3 rounded-xl bg-purple-600 px-8 py-4 font-bold transition hover:bg-purple-700"
              >
                Explore Products
                <ArrowRight size={20} />
              </a>

              <a
                href="#games"
                className="rounded-xl border border-white/30 bg-white/5 px-8 py-4 font-bold backdrop-blur-sm transition hover:border-purple-500 hover:text-purple-400"
              >
                Explore Games
              </a>
            </div>

            {/* STORE STATISTICS */}
            <div className="mt-14 flex flex-wrap gap-12">
              <div>
                <h3 className="text-3xl font-black text-purple-400">500+</h3>
                <p className="mt-1 text-sm text-gray-300">Products</p>
              </div>

              <div>
                <h3 className="text-3xl font-black text-purple-400">100+</h3>
                <p className="mt-1 text-sm text-gray-300">Games</p>
              </div>

              <div>
                <h3 className="text-3xl font-black text-purple-400">24/7</h3>
                <p className="mt-1 text-sm text-gray-300">Support</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section id="categories" className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-10">
          <p className="font-bold uppercase tracking-widest text-purple-500">
            Browse Collection
          </p>

          <h2 className="mt-2 text-4xl font-black">Gaming Categories</h2>
        </div>

        <div className="grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 md:grid-cols-4">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <button
                type="button"
                key={category.name}
                onClick={() => handleCategoryClick(category.name)}
                className="group rounded-2xl border border-white/10 bg-white/5 p-8 text-center transition hover:-translate-y-2 hover:border-purple-500 hover:bg-purple-500/10"
              >
                <Icon
                  size={42}
                  className="mx-auto text-purple-500 transition group-hover:scale-110"
                />

                <h3 className="mt-5 font-bold">{category.name}</h3>
              </button>
            );
          })}
        </div>
      </section>

      {/* PRODUCTS */}
      <Products
        onAddToCart={onAddToCart}
        favoriteIds={favoriteIds}
        onToggleFavorite={onToggleFavorite}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        searchQuery={productSearchQuery}
        onSearchChange={setProductSearchQuery}
      />

      {/* GAMES */}
      <Games
        onAddToCart={onAddToCart}
        favoriteIds={favoriteIds}
        onToggleFavorite={onToggleFavorite}
        searchQuery={gameSearchQuery}
        onSearchChange={setGameSearchQuery}
      />

      {/* PROMOTION */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="overflow-hidden rounded-3xl border border-purple-500/30 bg-linear-to-r from-purple-950 via-[#241047] to-[#0b0b12] p-10 md:p-16">
          <p className="flex items-center gap-2 font-bold uppercase tracking-widest text-purple-400">
            <Zap size={18} />
            Special Offer
          </p>

          <h2 className="mt-4 text-4xl font-black md:text-5xl">
            Upgrade Your
            <span className="block text-purple-400">Gaming Setup</span>
          </h2>

          <p className="mt-5 max-w-lg text-gray-300">
            Find your favorite gaming equipment and discover new gaming
            experiences.
          </p>

          <a
            href="#products"
            className="mt-8 inline-flex items-center gap-3 rounded-xl bg-purple-600 px-8 py-4 font-bold transition hover:bg-purple-700"
          >
            Shop Now
            <ArrowRight size={20} />
          </a>
        </div>
      </section>
    </>
  );
}

export default Home;
