import React, { useContext } from "react";
import { Link, NavLink } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import { FaMotorcycle, FaHeart, FaBalanceScale, FaSun, FaMoon, FaUser } from "react-icons/fa";
import "./Navbar.css";

export const Navbar = () => {
  const { theme, toggleTheme, wishlist, compareList } = useContext(AppContext);

  return (
    <nav className="navbar glass">
      <div className="navbar-container container">
        <Link to="/" className="navbar-logo">
          <FaMotorcycle className="logo-icon" />
          <span>BikeHub <span className="logo-highlight">AI</span></span>
        </Link>

        <div className="nav-menu">
          <NavLink to="/" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Home</NavLink>
          <NavLink to="/bikes" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Bikes</NavLink>
          <NavLink to="/scooters" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Scooters</NavLink>
          <NavLink to="/electric" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>EVs</NavLink>
        </div>

        <div className="nav-actions">
          <Link to="/compare" className="nav-action-btn" title="Compare Vehicles">
            <FaBalanceScale />
            {compareList.length > 0 && <span className="badge">{compareList.length}</span>}
          </Link>

          <Link to="/wishlist" className="nav-action-btn" title="Wishlist">
            <FaHeart />
            {wishlist.length > 0 && <span className="badge">{wishlist.length}</span>}
          </Link>

          <button onClick={toggleTheme} className="theme-toggle nav-action-btn" title="Toggle Theme">
            {theme === "dark" ? <FaSun style={{color: "#f59e0b"}} /> : <FaMoon />}
          </button>

          <Link to="/login" className="login-btn">
            <FaUser />
            <span>Login</span>
          </Link>
        </div>
      </div>
    </nav>
  );
};
export default Navbar;
