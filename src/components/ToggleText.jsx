import React, { useState } from "react";
import Button from "./Button";

const ToggleText = ({ isVisible, onToggle }) => {
  const [internalToggle, setInternalToggle] = useState(true);

  // decide which state to use
  const visible =
    isVisible !== undefined ? isVisible : internalToggle;

  const handleToggle = () => {
    if (onToggle) {
      onToggle();
    } else {
      setInternalToggle(prev => !prev);
    }
  };

  return (
    <div className="toggle-text">
      <Button btnText="Hide / Show" onClick={handleToggle} />

      {visible && (
        <p>
          Hello this is me Hassanprocoder{" "}
          <strong>SundayCode Founder</strong>
        </p>
      )}
    </div>
  );
};

export default ToggleText;
