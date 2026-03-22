import { useContext } from "react";
import { CartContext } from "../../context/CartContext";
import style from "../CartNumber/CartNumber.module.css";

export default function Header() {
  const context = useContext(CartContext);
  return <div className={style.cart}>🗑Cart: {context?.count.length || 0}</div>;
}
