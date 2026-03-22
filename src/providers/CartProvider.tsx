import { useEffect, useState, type ReactNode } from "react";
import axios from "axios";
import type Product from "../types/Product";
import { CartContext } from "../context/CartContext";

const CART_URL = "https://fakestoreapi.com/carts/user/1";
export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [count, setCount] = useState<Product[]>([]);
  useEffect(() => {
    const accessToken = localStorage.getItem("access_token");

    const config = {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    };
    async function fetchCart() {
        try{
               const { data } = await axios.get(CART_URL, config);
      setCount(data.products || data);
    } catch (error){
   console.error("Ошибка загрузки корзины", error);

    }
        }
   
    if (accessToken) fetchCart();
  }, []);

  const handleClear = ()=> setCount([]);
  const handlePlus = (product: Product)=> setCount([... count, product]) 

  return (
    <CartContext.Provider value={{ count, setCount, handleClear, handlePlus }}>
      {children}
    </CartContext.Provider>
  );
};