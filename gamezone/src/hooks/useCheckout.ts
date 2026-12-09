import { useCallback } from "react";
import { useNavigate } from "react-router-dom";

interface UseCheckoutProps {
  cartLength: number;
  onCloseCart: () => void;
  onClearCart: () => void;
}

export function useCheckout({
  cartLength,
  onCloseCart,
  onClearCart,
}: UseCheckoutProps) {
  const navigate = useNavigate();

  const handleCheckout = useCallback(() => {
    if (cartLength === 0) return;

    onCloseCart();
    navigate("/checkout");
  }, [cartLength, onCloseCart, navigate]);

  const handleOrderComplete = useCallback(() => {
    onClearCart();
  }, [onClearCart]);

  return {
    handleCheckout,
    handleOrderComplete,
  };
}
