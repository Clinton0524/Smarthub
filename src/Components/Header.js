import React, { useState } from "react";
import { Link } from "react-router-dom";

function Header({ toggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="logo"><Link to="/">
          SmartHub
        </Link></div>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
        ☰
      </button>

      <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
        <Link to="/" onClick={() => setMenuOpen(false)}>
          Home
        </Link>
        <Link to="/products" onClick={() => setMenuOpen(false)}>
          Products
        </Link>
        <Link to="/contact" onClick={() => setMenuOpen(false)}>
          Contact
        </Link>
      </nav>

      <button onClick={toggleTheme} className="theme-btn">
        🌙/☀️
      </button>
    </header>
  );
}

export default Header;
