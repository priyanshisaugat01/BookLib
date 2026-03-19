import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

function Navbar({ theme, setTheme }) {
  const location = useLocation();
  const navigate = useNavigate();

  const storedUser = localStorage.getItem("user");
  const user =
    storedUser && storedUser !== "undefined" ? JSON.parse(storedUser) : null;

  const handleThemeToggle = () => {
    setTheme(theme === "vintage" ? "royal" : "vintage");
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className={`main-navbar ${theme}`}>
      <div className="nav-logo">
        <Link to="/dashboard">BookLib</Link>
      </div>

      <div className="nav-links">
        <Link
          to="/dashboard"
          className={location.pathname === "/dashboard" ? "active-nav" : ""}
        >
          Dashboard
        </Link>

        <Link
          to="/search"
          className={location.pathname === "/search" ? "active-nav" : ""}
        >
          Search
        </Link>

        <Link
          to="/shelves"
          className={location.pathname === "/shelves" ? "active-nav" : ""}
        >
          Shelves
        </Link>

        <Link
          to="/rewards"
          className={location.pathname === "/rewards" ? "active-nav" : ""}
        >
          <Link to="/notes">Notes</Link>
          Rewards
        </Link>
        
      </div>

      <div className="nav-right">
        <button className="theme-toggle-btn" onClick={handleThemeToggle}>
          {theme === "vintage" ? "Royal Mode" : "Vintage Mode"}
        </button>

        {user && <span className="nav-user">Hi, {user.name}</span>}

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;