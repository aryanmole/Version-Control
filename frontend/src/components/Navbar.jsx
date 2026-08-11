
import React from "react";
import { Link } from "react-router-dom";
import "./navbar.css";

const Navbar = () => {
  return (
    <nav className="github-navbar">

      {/* Left side */}
      <div className="navbar-left">
        <Link to="/" className="github-logo">
          <img
            src="https://www.github.com/images/modules/logos_page/GitHub-Mark.png"
            alt="GitHub Logo"
          />
        </Link>

        <Link to="/" className="github-title">
          GitHub
        </Link>

        <div className="github-search">
          <span>⌕</span>

          <input
            type="text"
            placeholder="Search or jump to..."
          />

          <kbd>/</kbd>
        </div>
      </div>

      {/* Right side */}
      <div className="navbar-right">
        <Link to="/create" className="nav-link">
          Create Repository
        </Link>

        <Link to="/profile" className="nav-link">
          Profile
        </Link>

        <Link to="/profile" className="profile-avatar">
          <span>U</span>
        </Link>
      </div>

    </nav>
  );
};

export default Navbar;

