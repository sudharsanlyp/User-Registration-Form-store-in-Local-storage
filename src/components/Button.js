import React, { useState, useEffect } from "react";
import "./Button.css";

export default function Button({ type, text, onConfirmDelete, onClick }) {
  const [showConfirm, setShowConfirm] = useState(false);
  const [notification, setNotification] = useState("");

  const handleClick = () => {
    if (text.toLowerCase() === "delete") {
      // Show confirmation only for delete button
      setShowConfirm(true);
    } else {
      // For other buttons like Submit or Back
      if (onClick) onClick();
    }
  };

  const confirmDelete = () => {
    if (onConfirmDelete) onConfirmDelete();
    setShowConfirm(false);
    setNotification("🗑️ Record deleted successfully!");
  };

  const cancelDelete = () => {
    setShowConfirm(false);
  };

  // Hide notification automatically after 3 seconds
  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(""), 3000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  return (
    <div className="button-row">
      <button type={type} className="submit-btn" onClick={handleClick}>
        {text}
      </button>

      {/* ✅ Delete confirmation popup */}
      {showConfirm && (
        <div className="overlay">
          <div className="confirm-popup">
            <h3>Confirm Delete</h3>
            <p>Do you really want to delete this record?</p>
            <div className="popup-buttons">
              <button className="confirm-btn" onClick={confirmDelete}>
                Delete
              </button>
              <button className="cancel-btn" onClick={cancelDelete}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ✅ Custom notification */}
      {notification && (
        <div className="delete-notification">
          {notification}
        </div>
      )}
    </div>
  );
}
