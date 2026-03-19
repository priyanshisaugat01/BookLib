import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      alert("Please fill all fields");
      return;
    }

    try {
      const res = await fetch("http://https://booklib-tewl.onrender.com/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await res.json();
      console.log("Response data:", data);
      if (res.ok && data.token) {
  alert("Login successful 🎉");

  localStorage.setItem("token", data.token);

  localStorage.setItem(
    "user",
    JSON.stringify({
      _id: data._id,
      name: data.name,
      email: data.email,
    })
  );

  navigate("/dashboard");
} else {
  alert(data.message || "Login failed");
}
    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    }
  };

  return (
    <div className="auth-theme-page">
      <div className="auth-theme-overlay"></div>

      <div className="auth-theme-card">
        <p className="auth-theme-tag">Welcome Back Reader</p>
        <h1>Login to Your Library</h1>
        <p className="auth-theme-text">
          Continue your reading journey and step back into your personal library.
        </p>

        <form className="auth-theme-form" onSubmit={handleSubmit}>
          <div className="auth-theme-input-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="auth-theme-input-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="auth-theme-btn">
            Login
          </button>
        </form>

        <p className="auth-theme-switch">
          Don’t have an account? <Link to="/signup">Sign Up</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;