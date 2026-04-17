import { useState } from "react";

export default function Counter() {
  const [cnt, setCnt] = useState(0);

  const increment = () => {
    setCnt(cnt + 1);
  };

  const decrement = () => {
    setCnt(cnt - 1);
  };
  console.log(cnt);
  return (
    <div className="flex items-center justify-center gap-3">
      <button onClick={increment}>+</button>
      <h1>{cnt}</h1>
      <button onClick={decrement}>-</button>
    </div>
  );
}
