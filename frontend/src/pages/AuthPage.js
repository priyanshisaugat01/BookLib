import React from "react";
import { Link } from "react-router-dom";

const AuthPage = () => {
  return (
    <div className="auth-theme-page">
      <div className="auth-theme-overlay"></div>

      <div className="auth-choice-card">
        <p className="auth-theme-tag">Step Into Your Library</p>
        <h1>Begin Your Reading Journey</h1>
        <p className="auth-theme-text">
          Login to continue your story or create an account to start building
          your personal bookshelf.
        </p>

        <div className="auth-choice-buttons">
          <Link to="/login" className="auth-theme-btn secondary-btn">
            Login
          </Link>

          <Link to="/signup" className="auth-theme-btn">
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;