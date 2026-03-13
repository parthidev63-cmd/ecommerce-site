import React from "react";
import "./Navbar.css";

function Navbar({ darkMode, setDarkMode }) {

  return (
    <div className="navbar">
      <h2 className="logo">Electronics Store</h2>

      <button
        className="mode-btn"
        onClick={() => setDarkMode(!darkMode)}
      >
        {darkMode ? "☀ Light" : "🌙 Dark"}
      </button>

    </div>
  );
}

export default Navbar;