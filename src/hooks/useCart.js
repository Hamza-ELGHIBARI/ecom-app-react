import { useContext } from "react";
import CartContext from "../contexts/CartContext";

// Hook pratique pour utiliser le contexte
export function useCart() {
  return useContext(CartContext);
}