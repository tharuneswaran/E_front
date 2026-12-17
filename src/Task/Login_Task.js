import React, { useState } from 'react';
import './Login_Task.css';

function Login_Task() {
  // State variables for inputs and status message
  const [Email, setEmail] = useState("");
  const [Password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  // onChange handler for Email/Username input
  function handleEmailChange(event) {
    setEmail(event.target.value);
  }

  // onChange handler for Password input
  function handlePasswordChange(event) {
    setPassword(event.target.value);
  }

  // Function to check credentials on form submit
  function handleLogin(event) {
    event.preventDefault();

    // Check if the entered credentials match the required credentials
    if (Email === "gmailTest" && Password === "admin123") {
      setMessage("Login successful!");
      alert("Login successful!");
    } else {
      setMessage("Invalid username or password. Please try again!");
      alert("Invalid username or password!");
    }
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <h1 className="login-title">Login Page</h1>
        <form className="login-form" onSubmit={handleLogin}>
          <div className="form-group">
            <label className="form-label">Email / Username :</label>
            <input
              type="text"
              className="form-input"
              placeholder="Enter Email / Username"
              value={Email}
              onChange={handleEmailChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Password :</label>
            <input
              type="password"
              className="form-input"
              placeholder="Enter Password"
              value={Password}
              onChange={handlePasswordChange}
            />
          </div>

          <button type="submit" className="login-btn">Login</button>
        </form>

        {/* Show success (green) or error (red) message on screen */}
        {message && (
          <h3 className={`login-message ${message === "Login successful!" ? "success" : "error"}`}>
            {message}
          </h3>
        )}
      </div>
    </div>
  );
}

export default Login_Task;