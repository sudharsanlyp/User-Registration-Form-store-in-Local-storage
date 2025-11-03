import React from "react";
import "./ToggleSwitch.css";

export default function ToggleSwitch({ label, checked, onChange }) {
  return (
    <div className="toggle-container">
      <span className="toggle-label">{label}</span>
      <label className="switch">
        <input type="checkbox" checked={checked} onChange={onChange} />
        <span className="slider round"></span>
      </label>
      <span className="toggle-text">{checked ? "Yes" : "No"}</span>
    </div>
  );
}
