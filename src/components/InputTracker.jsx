import React, { useState } from "react";

const InputTracker = ({ text, onChange }) => {
  const [internalText, setInternalText] = useState("");

  const value =
    text !== undefined ? text : internalText;

  const handleChange = (e) => {
    if (onChange) {
      onChange(e);
    } else {
      setInternalText(e.target.value);
    }
  };

  return (
    <div className="input-tracker">
      <input
        type="text"
        value={value}
        onChange={handleChange}
        placeholder="type something here..."
      />
      <p>{value}</p>
    </div>
  );
};

export default InputTracker;
