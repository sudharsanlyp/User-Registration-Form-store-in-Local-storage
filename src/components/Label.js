import React from "react";

export default function Label({ text, required }) {
  return (
    <label>
      {text} {required && <span className="required">*</span>}
    </label>
  );
}
