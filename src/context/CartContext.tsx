"use client";
import { createContext } from "react";

interface CartContextValue {
  count: number;
  setCount: React.Dispatch<React.SetStateAction<number>>;
}

export const CartContext = createContext<CartContextValue | undefined>(
  undefined,
);
