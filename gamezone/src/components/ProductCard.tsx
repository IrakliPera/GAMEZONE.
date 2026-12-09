import type { Product } from "../types/Product";

import { ShoppingCart, Heart } from "lucide-react";

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
}

function ProductCard({
  product,
  onAddToCart,
  isFavorite,
  onToggleFavorite,
}: ProductCardProps) {
  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-xl border border-gray-200 bg-white transition hover:-translate-y-1 hover:border-purple-500 dark:border-white/10 dark:bg-[#15151f]">
      {/* IMAGE */}
      <div className="relative overflow-hidden bg-gray-100 dark:bg-[#20202c]">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          decoding="async"
          className="aspect-4/3 w-full object-cover transition duration-300 group-hover:scale-105"
        />

        {/* FAVORITES */}
        <button
          type="button"
          onClick={() => onToggleFavorite(product.id)}
          aria-label={
            isFavorite
              ? `Remove ${product.name} from favorites`
              : `Add ${product.name} to favorites`
          }
          aria-pressed={isFavorite}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-sm transition hover:scale-110"
        >
          <Heart
            size={18}
            className={isFavorite ? "fill-red-500 text-red-500" : "text-white"}
          />
        </button>
      </div>

      {/* INFORMATION */}
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        {/* CATEGORY */}
        <span className="text-[10px] font-bold uppercase tracking-wider text-purple-500">
          {product.category}
        </span>

        {/* NAME */}
        <h3 className="mt-2 line-clamp-2 min-h-12 text-sm font-bold text-gray-900 dark:text-white sm:text-base">
          {product.name}
        </h3>

        {/* DESCRIPTION */}
        <p className="mt-2 line-clamp-1 min-h-5 text-xs text-gray-500 dark:text-gray-400">
          {product.description}
        </p>

        {/* PRICE + CART */}
        <div className="mt-auto flex items-center justify-between gap-2 pt-4">
          <span className="text-base font-black text-purple-600 dark:text-purple-400 sm:text-lg">
            ${product.price.toFixed(2)}
          </span>

          <button
            type="button"
            onClick={() => onAddToCart(product)}
            aria-label={`Add ${product.name} to cart`}
            className="rounded-lg bg-linear-to-r from-red-500 to-purple-600 p-2.5 text-white shadow-lg shadow-purple-500/20 transition hover:scale-105"
          >
            <ShoppingCart size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
