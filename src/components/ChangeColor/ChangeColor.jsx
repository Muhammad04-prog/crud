import { useState } from "react";

const colors = ["red", "white", "blue", "green", "yellow"];

export default function ChangeColor() {
  const [color, setColor] = useState("white");

  function randomColor() {
    let randomIndex = ~~(Math.random() * colors.length);
    setColor(colors[randomIndex]);
  }
  return (
    <div
      style={{
        backgroundColor: color,
      }}
    >
      <div>
        {color}
        <button onClick={randomColor}>Click</button>
      </div>
    </div>
  );
}
