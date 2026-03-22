import ProductList from "../../components/ProductList";
import Toggle from "../../components/Toggle";
import CartNumber from "../../components/CartNumber";
import styles from "./Home.module.css";
import { ChildA } from "../../components/ChildA";
import { ChildB } from "../../components/ChildB";
import { useState } from "react";

export default function Home() {
  const [count, setCount] = useState(0);
  return (
    <div className={styles.container}>
      Home
      <ProductList />
      <Toggle value={false} />
      <Toggle value={true} />
      <ChildA count={count} setCount={setCount} />
      <ChildB count={count} setCount={setCount} />
      <CartNumber />
    </div>
  );
}
