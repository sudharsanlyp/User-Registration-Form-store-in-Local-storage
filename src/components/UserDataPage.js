import React, { useEffect, useState } from "react";
import "./RegistrationForm.css";
import Button from "./Button"; // ✅ use your reusable button
import { useNavigate } from "react-router-dom";


export default function UserDataPage() {
  const [users, setUsers] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const navigate = useNavigate();
  const [editData, setEditData] = useState({
    firstName: "",
    lastName: "",
    dob: "",
    phone: "",
    email: "",
    password: "",
    aadhaar: "",
    pan: "",
    favoriteBooks: [],

  });

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("users")) || [];
    setUsers(stored);
  }, []);

  const handleDelete = (index) => {
    const updated = [...users];
    updated.splice(index, 1);
    localStorage.setItem("users", JSON.stringify(updated));
    setUsers(updated);
  };

  const handleEdit = (index) => {
    setEditIndex(index);
    setEditData(users[index]);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditData({ ...editData, [name]: value });
  };

  const handleUpdate = () => {
    const updated = [...users];
    updated[editIndex] = editData;
    localStorage.setItem("users", JSON.stringify(updated));
    setUsers(updated);
    setEditIndex(null);

    // ✅ Replace browser alert with custom success message
    const successDiv = document.createElement("div");
    successDiv.textContent = "✅ User updated successfully!";
    successDiv.style.position = "fixed";
    successDiv.style.top = "20px";
    successDiv.style.right = "20px";
    successDiv.style.backgroundColor = "#4CAF50";
    successDiv.style.color = "#fff";
    successDiv.style.padding = "10px 20px";
    successDiv.style.borderRadius = "8px";
    successDiv.style.boxShadow = "0 0 10px rgba(0,0,0,0.2)";
    document.body.appendChild(successDiv);
    setTimeout(() => successDiv.remove(), 2000);
  };

  return (
    <div className="create-btn-wrapper">
      <Button
        text="← Create"
        type="button"
        onClick={() => navigate("/")}
      />
      <h2 className="table-title">User Data</h2>

      {users.length === 0 ? (
        <p className="no-records">No records found.</p>
      ) : (
        <table className="user-table">
          <thead>
            <tr>
              <th>SI No</th>
              <th>First Name</th>
              <th>Last Name</th>
              <th>DOB</th>
              <th>Phone</th>
              <th>Email</th>
              <th>Aadhaar</th>
              <th>PAN</th>
              <th>Favorite Books</th>
              <th>Notifications</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>
                  {user.firstName
                    ? user.firstName.charAt(0).toUpperCase() +
                    user.firstName.slice(1).toLowerCase()
                    : ""}
                </td>
                <td>{user.lastName?.toUpperCase()}</td>
                <td>{new Date(user.dob).toLocaleDateString("en-GB")}</td>
                <td>{user.phone}</td>
                <td>{user.email}</td>
                <td>{user.aadhaar || "-"}</td>
                <td>{user.pan || "-"}</td>
                <td>{user.favoriteBooks?.join(", ") || "-"}</td>
                <td>{user.notifications?.length ? user.notifications.join(", ") : "-"}</td>

                <td>
                  <button
                    onClick={() => handleEdit(index)}
                    className="edit-btn"
                  >
                    Edit
                  </button>

                  {/* ✅ Replace delete button with your Button.js */}
                  <Button
                    text="Delete"
                    type="button"
                    onConfirmDelete={() => handleDelete(index)}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {editIndex !== null && (
        <div className="edit-modal">
          <div className="edit-box">
            <h3>Edit User Details</h3>
            <label>First Name:</label>
            <input
              type="text"
              name="firstName"
              value={editData.firstName}
              onChange={handleChange}
            />

            <label>Last Name:</label>
            <input
              type="text"
              name="lastName"
              value={editData.lastName}
              onChange={handleChange}
            />

            <label>Date of Birth:</label>
            <input
              type="date"
              name="dob"
              value={editData.dob}
              onChange={handleChange}
            />

            <label>Phone:</label>
            <input
              type="tel"
              name="phone"
              value={editData.phone}
              onChange={handleChange}
            />

            <label>Email:</label>
            <input
              type="email"
              name="email"
              value={editData.email}
              onChange={handleChange}
            />

            <label>Aadhaar Card:</label>
            <input
              type="text"
              name="aadhaar"
              value={editData.aadhaar || ""}
              onChange={handleChange}
            />

            <label>Pan Card:</label>
            <input
              type="text"
              name="pan"
              value={editData.pan || ""}
              onChange={handleChange}
            />

            <div className="edit-btns">
              <button onClick={handleUpdate} className="update-btn">
                Update
              </button>
              <button
                onClick={() => setEditIndex(null)}
                className="delete-btn"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
