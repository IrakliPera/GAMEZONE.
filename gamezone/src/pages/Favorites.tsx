import { Heart, ShoppingCart, Trash2, X } from "lucide-react";
import type { Product } from "../types/Product";

interface FavoritesProps {
  items: Product[];
  onClose: () => void;
  onRemove: (id: number) => void;
  onAddToCart: (product: Product) => void;
}

function Favorites({ items, onClose, onRemove, onAddToCart }: FavoritesProps) {
  return (
    <div className="fixed inset-0 z-100 bg-black/70" onClick={onClose}>
      <div
        className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-white/10 bg-[#11111b]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/10 p-6">
          <div className="flex items-center gap-3">
            <Heart size={24} className="text-purple-400" />

            <div>
              <h2 className="text-xl font-bold">My Favorites</h2>

              <p className="text-sm text-gray-400">
                {items.length} saved products
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close favorites"
            className="text-gray-400 transition hover:text-white"
          >
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <Heart size={55} className="mb-4 text-gray-600" />

              <h3 className="text-xl font-bold">No favorites yet</h3>

              <p className="mt-2 text-gray-400">
                Add products you like to your favorites.
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 border-b border-white/10 pb-5"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-24 w-24 rounded-xl object-cover"
                  />

                  <div className="flex flex-1 flex-col">
                    <h3 className="font-bold">{item.name}</h3>

                    <p className="mt-1 text-purple-400">
                      ${item.price.toFixed(2)}
                    </p>

                    <div className="mt-auto flex items-center justify-between">
                      <button
                        onClick={() => onAddToCart(item)}
                        className="flex items-center gap-2 rounded-lg bg-purple-600 px-3 py-2 text-sm font-semibold transition hover:bg-purple-700"
                      >
                        <ShoppingCart size={16} />
                        Add to cart
                      </button>

                      <button
                        onClick={() => onRemove(item.id)}
                        aria-label={`Remove ${item.name} from favorites`}
                        className="text-red-400 transition hover:text-red-300"
                      >
                        <Trash2 size={19} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Favorites;
