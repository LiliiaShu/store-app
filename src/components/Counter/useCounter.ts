import { useState } from "react";

export default function useCounter() {
  const [count, setCount] = useState<number>(0);
  // принимает intitial state - начальное значение стейта
  // возвращает tuple (кортеж - массив) в котором на первой позиции
  // - переменная состояния (state)
  // на второй позиции - сеттер для этого стейта
  // для создания состояния внутри компонента - при изменении которого -
  // происходит rerender компонента
  function handlePlus() {
    // setCount(15);
    setCount((prev) => prev + 1);
  }
  function handleMinus() {
    setCount((prev) => prev - 1);
  }
  function handleClear() {
    setCount(0);
  }
  return { count, handleClear, handleMinus, handlePlus };
}
