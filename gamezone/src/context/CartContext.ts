import { createContext } from "react";

import type { Product } from "../types/Product";
import type { CartItem } from "../types/cart";

export interface CartContextType {
  cart: CartItem[];
  cartCount: number;

  addToCart: (product: Product) => void;
  increase: (id: number) => void;
  decrease: (id: number) => void;
  remove: (id: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export default CartContext;
