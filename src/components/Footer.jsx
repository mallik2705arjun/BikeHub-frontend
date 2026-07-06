import React from "react";
import { Link } from "react-router-dom";
import { FaMotorcycle, FaFacebook, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";
import "./Footer.css";

export const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container container">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <FaMotorcycle className="logo-icon" />
            <span>BikeHub <span className="logo-highlight">AI</span></span>
          </Link>
          <p className="footer-description">
            Your next-generation smart bike showroom companion. Discover, compare, and get AI recommendations for your perfect two-wheeler.
          </p>
          <div className="social-icons">
            <a href="https://facebook.com" target="_blank" rel="noreferrer"><FaFacebook /></a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer"><FaTwitter /></a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer"><FaInstagram /></a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer"><FaYoutube /></a>
          </div>
        </div>

        <div className="footer-links-grid">
          <div className="footer-column">
            <h4>Browse</h4>
            <Link to="/bikes">Motorcycles</Link>
            <Link to="/scooters">Scooters</Link>
            <Link to="/electric">Electric Vehicles</Link>
          </div>

          <div className="footer-column">
            <h4>Quick Links</h4>
            <Link to="/compare">Compare Tool</Link>
            <Link to="/wishlist">My Wishlist</Link>
            <Link to="/admin">Admin Panel</Link>
          </div>

          <div className="footer-column">
            <h4>Contact Us</h4>
            <p>Email: contact@bikehub.ai</p>
            <p>Phone: +91 98765 43210</p>
            <p>Address: Tech Hub, Bangalore, India</p>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container bottom-content">
          <p>&copy; {new Date().getFullYear()} BikeHub AI. Built with MERN Stack & Gemini.</p>
          <p>All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
