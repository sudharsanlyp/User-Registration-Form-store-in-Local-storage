import React, { useState } from "react";
import "./RegistrationForm.css";
import Label from "./Label";
import InputField from "./InputField";
import Button from "./Button";
import ToggleSwitch from "./ToggleSwitch";

export default function RegistrationForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    dob: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
    aadhaar: "",
    pan: "",
    favoriteBooks: [],
    notificationToggle: false,  // new
    notifications: [],          // new
  });


  const [firstNameError, setFirstNameError] = useState("");
  const [lastNameError, setLastNameError] = useState("");
  const [dobError, setDobError] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");
  const [aadhaarError, setAadhaarError] = useState("");
  const [panError, setPanError] = useState("");
  const [showAadhaar, setShowAadhaar] = useState(false);
  const [showPan, setShowPan] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false); // ✅ Dropdown toggle
  const [favoriteBooksError, setFavoriteBooksError] = useState("");


  // ✅ 15 Favorite Book Options
  const bookOptions = [
    "The Alchemist",
    "Harry Potter",
    "Wings of Fire",
    "Rich Dad Poor Dad",
    "The Power of Habit",
    "Think and Grow Rich",
    "The Monk Who Sold His Ferrari",
    "Atomic Habits",
    "The 7 Habits of Highly Effective People",
    "Deep Work",
    "You Can Win",
    "Ikigai",
    "The Subtle Art of Not Giving a F*ck",
    "How to Win Friends and Influence People",
    "The Psychology of Money",
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "firstName") {
      if (/^[A-Za-z]*$/.test(value)) setFirstNameError("");
      else setFirstNameError("Provide valid First name");
    }
    if (name === "lastName") {
      if (/^[A-Za-z]*$/.test(value)) setLastNameError("");
      else setLastNameError("Provide valid Last name");
    }
    if (name === "dob") {
      const selectedDate = new Date(value);
      const today = new Date();
      const minAge = 18;
      let age = today.getFullYear() - selectedDate.getFullYear();
      const monthDiff = today.getMonth() - selectedDate.getMonth();
      const dayDiff = today.getDate() - selectedDate.getDate();
      if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) age--;
      if (selectedDate >= today) setDobError("Future dates are not allowed");
      else if (age < minAge) setDobError("You must be at least 18 years old");
      else setDobError("");
    }
    if (name === "phone") {
      if (!/^\d*$/.test(value)) return;
      let errorMsg = "";
      if (value) {
        if (!/^[6-9]/.test(value)) errorMsg = "Provide valid phone number";
        else if (!/^\d+$/.test(value)) errorMsg = "Provide valid phone number";
        else if (value.length !== 10) errorMsg = "Provide valid phone number";
        else if (/(.)\1{3,}/.test(value))
          errorMsg = "Provide valid phone number";
      }
      setPhoneError(errorMsg);
    }
    if (name === "email") {
      const pattern = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,3}$/;
      if (!pattern.test(value)) setEmailError("Provide valid Email");
      else setEmailError("");
    }
    if (name === "password") {
      const pattern =
        /^(?=.*[A-Za-z])(?=.*\d)(?=.*[!@#$%^&*()_+={}[\]|\\:;"'<>,.?/~`-]).{8,}$/;
      if (!pattern.test(value))
        setPasswordError(
          "Password must have 1 uppercase, 1 lowercase, 1 special symbol, and at least 8 characters"
        );
      else setPasswordError("");
      if (formData.confirmPassword && value !== formData.confirmPassword)
        setConfirmPasswordError("Passwords do not match");
      else setConfirmPasswordError("");
    }
    if (name === "confirmPassword") {
      if (value !== formData.password)
        setConfirmPasswordError("Password Mismatch.");
      else setConfirmPasswordError("");
    }
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ Empty field validations
    if (!formData.firstName) {
      setFirstNameError("Provide valid Firstname");
      return;
    }
    if (!formData.dob) {
      setDobError("Provide valid Date of birth");
      return;
    }
    // ✅ Phone validation
    if (!formData.phone || formData.phone.length !== 10) {
      setPhoneError("Provide valid phone number");
      return;
    }

    if (!formData.email) {
      setEmailError("Provide valid Email");
      return;
    }

    // ✅ Email format validation
    const emailPattern = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,3}$/;
    if (!emailPattern.test(formData.email)) {
      setEmailError("Provide valid Email");
      return;
    }



    // ✅ Aadhaar validation check
    if (showAadhaar && !formData.aadhaar) {
      setAadhaarError("Provide valid aadhar number");
      return;
    }

    if (showPan && !formData.pan) {
      setPanError("Provide valid PAN number");
      return;
    }
    // ✅ Favorite books validation
    if (formData.favoriteBooks.length === 0) {
      setFavoriteBooksError("Please select at least one favorite book");
      return;
    } else {
      setFavoriteBooksError("");
    }
    if (
      firstNameError ||
      lastNameError ||
      dobError ||
      phoneError ||
      emailError ||
      passwordError ||
      confirmPasswordError ||
      aadhaarError ||
      panError
    ) {
      return;
    }

    if (formData.phone.length !== 10) {
      setPhoneError("Provide valid phone number"); // show inline error instead
      return;
    }

    const existing = JSON.parse(localStorage.getItem("users")) || [];
    existing.unshift(formData);
    localStorage.setItem("users", JSON.stringify(existing));
    window.location.href = "/userdata";
  };

  const today = new Date();
  const maxDate = new Date(
    today.getFullYear() - 18,
    today.getMonth(),
    today.getDate()
  )
    .toISOString()
    .split("T")[0];

  const fields = [
    { label: "First Name", name: "firstName", type: "text", required: true, error: firstNameError },
    { label: "Last Name", name: "lastName", type: "text", error: lastNameError },
    { label: "Date of Birth", name: "dob", type: "date", required: true, max: maxDate, error: dobError },
    { label: "Phone Number", name: "phone", type: "tel", required: true, maxLength: "10", error: phoneError },
    { label: "Email ID", name: "email", type: "email", required: true, error: emailError },
    { label: "Password", name: "password", type: "password", error: passwordError },
    { label: "Confirm Password", name: "confirmPassword", type: "password", error: confirmPasswordError },
  ];

  return (
    <div className="registration-container">
      <h2 className="form-title">User Registration Form</h2>
      <form className="registration-form" onSubmit={handleSubmit}>
        {fields.map((field) => (
          <div key={field.name} className="form-row">
            <Label text={field.label} required={field.required} />
            <InputField
              type={field.type}
              name={field.name}
              value={formData[field.name]}
              onChange={handleChange}
              max={field.max}
              maxLength={field.maxLength}
              error={field.error} // keep this to show your custom errors
            />
          </div>
        ))}



        {/* ✅ Aadhaar Toggle */}
        <ToggleSwitch
          label="Do you have Aadhaar Card?"
          checked={showAadhaar}
          onChange={(e) => {
            setShowAadhaar(e.target.checked);
            if (!e.target.checked) {
              setFormData({ ...formData, aadhaar: "" });
              setAadhaarError("");
            }
          }}
        />
        {showAadhaar && (
          <div className="form-row">
            <Label text="Aadhaar Number" required />
            <InputField
              type="text"
              name="aadhaar"
              value={formData.aadhaar}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, "");
                setFormData({ ...formData, aadhaar: value });
                if (!/^[2-9][0-9]{11}$/.test(value))
                  setAadhaarError("Provide valid aadhaar number");
                else setAadhaarError("");
              }}
              maxLength="12"
              required
              error={aadhaarError}
            />
          </div>
        )}

        {/* ✅ PAN Toggle */}
        <ToggleSwitch
          label="Do you have PAN Card?"
          checked={showPan}
          onChange={(e) => {
            setShowPan(e.target.checked);
            if (!e.target.checked) {
              setFormData({ ...formData, pan: "" });
              setPanError("");
            }
          }}
        />
        {showPan && (
          <div className="form-row">
            <Label text="PAN Number" required />
            <InputField
              type="text"
              name="pan"
              value={formData.pan.toUpperCase()}
              onChange={(e) => {
                const value = e.target.value.toUpperCase();
                setFormData({ ...formData, pan: value });
                const pattern = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
                if (!pattern.test(value))
                  setPanError("Provide valid pancard number");
                else setPanError("");
              }}
              maxLength="10"
              required
              error={panError}
            />
          </div>
        )}
        {/* ✅ Notification Preference Section */}
        <div className="form-row">
          <Label text="Any update you want notification?" />
          <ToggleSwitch
            label=""
            checked={formData.wantNotification || false}
            onChange={(e) => {
              const checked = e.target.checked;
              setFormData({
                ...formData,
                wantNotification: checked,
                notifications: checked ? formData.notifications || [] : [],
              });
            }}
          />
        </div>

        {/* ✅ If YES → show Email, WhatsApp, SMS checkboxes */}
        {formData.wantNotification && (
          <div className="form-row">
            <Label text="Select Notification Type" />
            <div className="notification-options">
              {["Email", "WhatsApp", "SMS"].map((option) => (
                <label key={option} className="dropdown-item">
                  <input
                    type="checkbox"
                    value={option}
                    checked={formData.notifications?.includes(option)}
                    onChange={(e) => {
                      const selected = formData.notifications?.includes(option)
                        ? formData.notifications.filter((n) => n !== option)
                        : [...(formData.notifications || []), option];
                      setFormData({ ...formData, notifications: selected });
                    }}
                  />
                  {option}
                </label>
              ))}
            </div>
          </div>
        )}
        {/* ✅ Favorite Book Collection - Multi-select Dropdown */}
        <div className="form-row favorite-books-section">
          <Label text="Favorite Book Collection" required />

          <div className="multi-select-dropdown">
            <div
              className="dropdown-header"
              onClick={() => setDropdownOpen(!dropdownOpen)}
            >
              {formData.favoriteBooks.length > 0
                ? formData.favoriteBooks.join(", ")
                : "Select favorite books"}
              <span className="dropdown-arrow">{dropdownOpen ? "▲" : "▼"}</span>
            </div>

            {dropdownOpen && (
              <div className="dropdown-list">
                <label className="dropdown-item select-all">
                  <input
                    type="checkbox"
                    checked={formData.favoriteBooks.length === bookOptions.length}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setFormData({ ...formData, favoriteBooks: [...bookOptions] });
                        setFavoriteBooksError(""); // clear error
                      } else {
                        setFormData({ ...formData, favoriteBooks: [] });
                      }
                    }}
                  />
                  Select All
                </label>

                {bookOptions.map((book) => (
                  <label key={book} className="dropdown-item">
                    <input
                      type="checkbox"
                      value={book}
                      checked={formData.favoriteBooks.includes(book)}
                      onChange={() => {
                        const selected = formData.favoriteBooks.includes(book)
                          ? formData.favoriteBooks.filter((b) => b !== book)
                          : [...formData.favoriteBooks, book];
                        setFormData({ ...formData, favoriteBooks: selected });
                        setFavoriteBooksError(""); // clear error if selected
                      }}
                    />
                    {book}
                  </label>
                ))}
              </div>
            )}

            {/* ✅ Error message directly under dropdown, aligned left */}
            {favoriteBooksError && (
              <span className="error-message">{favoriteBooksError}</span>
            )}
          </div>
        </div>

        <div style={{ textAlign: "center", marginTop: "20px" }}>
          <Button type="submit" text="Register" />
        </div>

      </form>
    </div>
  );
}
