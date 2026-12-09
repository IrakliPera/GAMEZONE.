import { Minus, Plus, Trash2, X, ShoppingCart } from "lucide-react";

import type { CartItem } from "../types/cart";

interface CartProps {
  items: CartItem[];
  onClose: () => void;
  onIncrease: (id: number) => void;
  onDecrease: (id: number) => void;
  onRemove: (id: number) => void;
  onCheckout: () => void;
}

function Cart({
  items,
  onClose,
  onIncrease,
  onDecrease,
  onRemove,
  onCheckout,
}: CartProps) {
  const totalPrice = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const totalItems = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="fixed inset-0 z-100 bg-black/70" onClick={onClose}>
      <div
        className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-white/10 bg-[#11111b]"
        onClick={(event) => event.stopPropagation()}
      >
        {/* HEADER */}
        <div className="flex items-center justify-between border-b border-white/10 p-6">
          <div className="flex items-center gap-3">
            <ShoppingCart className="text-purple-400" size={24} />

            <div>
              <h2 className="text-xl font-bold">Shopping Cart</h2>

              <p className="text-sm text-gray-400">{totalItems} items</p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close cart"
            className="text-gray-400 transition hover:text-white"
          >
            <X size={24} />
          </button>
        </div>

        {/* CART CONTENT */}
        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <ShoppingCart size={55} className="mb-4 text-gray-600" />

              <h3 className="text-xl font-bold">Your cart is empty</h3>

              <p className="mt-2 text-gray-400">
                Add some products to get started.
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

                    {/* QUANTITY */}
                    <div className="mt-auto flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => onDecrease(item.id)}
                          aria-label={`Decrease ${item.name} quantity`}
                          className="rounded-lg bg-white/10 p-2 transition hover:bg-purple-600"
                        >
                          <Minus size={15} />
                        </button>

                        <span className="font-bold">{item.quantity}</span>

                        <button
                          onClick={() => onIncrease(item.id)}
                          aria-label={`Increase ${item.name} quantity`}
                          className="rounded-lg bg-white/10 p-2 transition hover:bg-purple-600"
                        >
                          <Plus size={15} />
                        </button>
                      </div>

                      <button
                        onClick={() => onRemove(item.id)}
                        aria-label={`Remove ${item.name}`}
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

        {/* TOTAL */}
        <div className="border-t border-white/10 p-6">
          <div className="mb-5 flex items-center justify-between">
            <span className="text-gray-400">Total:</span>

            <span className="text-2xl font-black text-purple-400">
              ${totalPrice.toFixed(2)}
            </span>
          </div>

          <button
            type="button"
            disabled={items.length === 0}
            onClick={onCheckout}
            className="w-full rounded-xl bg-purple-600 py-4 font-bold transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cart;
