import { useState } from "react";
import { Button } from "../ui/Button/Button";

export default function Counter() {
  const headingText = "Counter";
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
  return (
    <div>
      <h2>{headingText}</h2>
      <div>Count: {count}</div>
      <Button onClick={handleMinus}>-</Button>
      <Button onClick={handlePlus}>+</Button>
      <Button onClick={handleClear} variant="danger">
        Clear
      </Button>
    </div>
  );
}
