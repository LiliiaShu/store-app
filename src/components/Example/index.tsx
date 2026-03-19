import { useEffect, useState } from "react";

export default function Example() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    // при первом рендере - и при любых изменениях
    console.log("Use Effect version 1");
  });

  useEffect(() => {
    // при первом рендере - и при любых изменениях
    console.log("Use Effect version 2");
  }, []);

  useEffect(() => {
    // при первом рендере - и когда поменялся state
    console.log("Use Effect version 3");
  }, [count]);

  useEffect(() => {
    const interval = setInterval(() => {
      console.log("Bip");
    }, 1000);

    // clean up function
    // можно указать в ретерне cleanup функцию
    // она срабатывать в момент Unmount
    return () => {
      console.log("Clean up");
      clearInterval(interval);
    };
  }, []);
  return (
    <div>
      <h2>Example for useEffect</h2>
      <button type="button" onClick={() => setCount((prev) => prev + 1)}>
        +
      </button>
      <p>Count:{count}</p>
    </div>
  );
}

// component lifecycle - жизненный цикл
// Mount - первое появлением - первый рендер
// Update - меняются значения стейта
// Unmount - размонтирование - когда исчезает - закрывается

// callback - функция, которую мы передаём в вызов другой функции
