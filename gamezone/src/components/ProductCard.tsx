import type { Product } from "../types/Product";
import { ShoppingCart, Star, Heart } from "lucide-react";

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
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#151520] transition hover:border-purple-500">
      <div className="relative">
        <img
          src={product.image}
          alt={product.name}
          className="h-52 w-full object-cover"
        />

        <button
          onClick={() => onToggleFavorite(product.id)}
          aria-label={
            isFavorite
              ? `Remove ${product.name} from favorites`
              : `Add ${product.name} to favorites`
          }
          className="absolute right-3 top-3 rounded-full bg-black/60 p-3 text-white backdrop-blur transition hover:bg-purple-600"
        >
          <Heart
            size={20}
            fill={isFavorite ? "currentColor" : "none"}
            className={isFavorite ? "text-red-500" : ""}
          />
        </button>
      </div>

      <div className="p-5">
        <h3 className="text-lg font-bold">{product.name}</h3>

        <p className="mt-2 text-sm text-gray-400">{product.description}</p>

        <div className="mt-3 flex items-center gap-2 text-yellow-400">
          <Star size={16} fill="currentColor" />
          <span>{product.rating}</span>
        </div>

        <div className="mt-5 flex items-center justify-between">
          <span className="text-xl font-bold text-purple-400">
            ${product.price.toFixed(2)}
          </span>

          <button
            onClick={() => onAddToCart(product)}
            aria-label={`Add ${product.name} to cart`}
            className="rounded-xl bg-purple-600 p-3 transition hover:bg-purple-700"
          >
            <ShoppingCart size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
