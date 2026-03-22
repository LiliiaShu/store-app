import { Button } from "../ui/Button/Button";
import useCart from "./useCart";

export default function CartNumber() {
  const headingText = "Корзина";
  const { count, handleClear, handlePlus } = useCart();
  return (
    <div>
      <h2>{headingText}</h2>
      {count.length > 0 ? (
        <div>
          <p>{count.length}</p>
        </div>
      ) : (
        <div>Корзина пуста</div>
      )}

      <Button onClick={() => handlePlus(count[0])}>+</Button>
      <Button onClick={handleClear} variant="danger">
        Clear
      </Button>
    </div>
  );
}
