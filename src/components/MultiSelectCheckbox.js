import React from "react";
import "./MultiSelectCheckbox.css";

export default function MultiSelectCheckbox({ options, selectedValues, onChange }) {
  const handleCheckboxChange = (value) => {
    if (selectedValues.includes(value)) {
      onChange(selectedValues.filter((item) => item !== value));
    } else {
      onChange([...selectedValues, value]);
    }
  };

  return (
    <div className="multi-select-checkbox">
      {options.map((option) => (
        <label key={option} className="checkbox-item">
          <input
            type="checkbox"
            value={option}
            checked={selectedValues.includes(option)}
            onChange={() => handleCheckboxChange(option)}
          />
          <span>{option}</span>
        </label>
      ))}
    </div>
  );
}
