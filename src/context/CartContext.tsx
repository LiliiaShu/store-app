import { createContext } from "react";
import type Product from "../types/Product";

interface CartContextValue {
  count: Product[];
  setCount: (value: Product[] | ((prev: Product[])=> Product[])) => void;
  handleClear: () => void;
  handlePlus: (product: Product) => void;
}

export const CartContext = createContext<CartContextValue>({} as CartContextValue 
);
