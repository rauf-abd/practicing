import React from "react";
import Button from "./Button";

export default function Counter() {
  const [count, setCount] = React.useState(0);

  function handleDecrease() {
    setCount((count) => (count > 0 ? count - 1 : 0));
  }
  function handleIncrease() {
    setCount((count) => count + 1);
  }

  return (
    <div style={{ display: "flex", gap: "20px" }}>
      <Button onClick={handleDecrease}>-</Button>
      <Button onClick={handleIncrease}>+</Button>
      <span>{count}</span>
      <Button onClick={() => setCount(0)}>Reset</Button>
    </div>
  );
}
