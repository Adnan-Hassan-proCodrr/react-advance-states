import React, { useState } from "react";
import Button from "./Button";

const Counter = ({
  count: externalCount,
  onIncrement,
  onDecrement,
  onReset
}) => {
  const [internalCount, setInternalCount] = useState(0);

  // decide which state to use
  const count = externalCount !== undefined ? externalCount : internalCount;

  const handleIncrement = () => {
    if (onIncrement) onIncrement();
    else setInternalCount(prev => prev + 1);
  };

  const handleDecrement = () => {
    if (onDecrement) onDecrement();
    else setInternalCount(prev => prev - 1);
  };

  const handleReset = () => {
    if (onReset) onReset();
    else setInternalCount(0);
  };

  return (
    <div className="counter-app">
      <h2>Count: <span>{count}</span></h2>

      <div className="btns">
        <Button btnText="Increment" onClick={handleIncrement} />
        <Button btnText="Decrement" onClick={handleDecrement} />
        <Button btnText="Reset" onClick={handleReset} />
      </div>
    </div>
  );
};

export default Counter;
