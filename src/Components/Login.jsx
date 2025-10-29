import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css"; // We'll use a separate CSS file

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validateLogin = () => {
    if (formData.username.trim() === "" || formData.password.trim() === "") {
      alert("⚠️ Please enter both username and password!");
      return false;
    }
    return true;
  };

  const handleBusOperatorLogin = () => {
    if (validateLogin()) {
      navigate("/addbuses");
    }
  };

  const handleTicketBookerLogin = () => {
    if (validateLogin()) {
      navigate("/bookbuses");
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Login</h2>

        <input
          type="text"
          name="username"
          placeholder="Enter username"
          value={formData.username}
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Enter password"
          value={formData.password}
          onChange={handleChange}
        />

        <button className="bus-btn" onClick={handleBusOperatorLogin}>
          Login as Bus Operator
        </button>

        <button className="ticket-btn" onClick={handleTicketBookerLogin}> 
          Login as Ticket Booker
        </button>
      </div>
    </div>
  );
};

export default Login;
