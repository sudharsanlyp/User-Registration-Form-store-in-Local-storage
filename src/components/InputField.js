import React from "react";
import "./InputField.css";

export default function InputField({
  type,
  name,
  value,
  onChange,
  max,
  maxLength,
  error,
}) {
  return (
    <div className="input-container">
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        max={max}
        maxLength={maxLength}
      />
      {error && <span className="error-message">{error}</span>}
    </div>
  );
}
