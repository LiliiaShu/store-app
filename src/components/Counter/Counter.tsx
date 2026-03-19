import { Button } from "../ui/Button/Button";
import useCounter from "./useCounter";

export default function Counter() {
  const headingText = "Counter";
  const { count, handleClear, handleMinus, handlePlus } = useCounter();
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
