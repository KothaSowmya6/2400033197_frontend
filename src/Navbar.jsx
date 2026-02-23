import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

const Navbar = ({ userRole }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const roleLabel = userRole ? userRole.charAt(0).toUpperCase() + userRole.slice(1) : "";

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to={userRole ? `/${userRole}` : "/"} className="navbar-brand">
          Mutual Fund
        </Link>

        {userRole && (
          <div className="navbar-right">
            <Link
              to={`/${userRole}`}
              className="navbar-link navbar-link--active"
            >
              {roleLabel} Dashboard
            </Link>
            <span className="navbar-role">{roleLabel}</span>
            <button type="button" onClick={handleLogout} className="navbar-btn">
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;