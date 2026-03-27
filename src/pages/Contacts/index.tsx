"use client";
import { useContext } from "react";
import { CartContext } from "../../context/CartContext";

export default function Contacts() {
  const context = useContext(CartContext);
  const count  = context?.count ?? 0;
  return <div>Contacts{count}</div>;
}
