import { useContext } from "react";
import { CartContext } from "../../context/CartContext";

export default function Contacts() {
  const { count } = useContext(CartContext);
  return <div>Contacts{count}</div>;
}
