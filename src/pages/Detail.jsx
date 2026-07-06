import React, { useState, useEffect, useContext } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { AppContext } from "../context/AppContext";
import { FaHeart, FaRegHeart, FaBalanceScale, FaShareAlt, FaCheckCircle, FaTimesCircle, FaStar } from "react-icons/fa";
import "./Detail.css";

export const Detail = () => {
  const { id } = useParams();
  const { wishlist, addToWishlist, removeFromWishlist, toggleCompare, compareList } = useContext(AppContext);

  const [vehicle, setVehicle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const fetchVehicle = async () => {
      setLoading(true);
      try {
        const res = await axios.get(`http://localhost:5000/api/bikes/${id}`);
        setVehicle(res.data);
      } catch (error) {
        console.error("Error fetching vehicle detail:", error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchVehicle();
  }, [id]);

  if (loading) {
    return <div className="spinner-container"><div className="spinner"></div></div>;
  }

  if (!vehicle) {
    return (
      <div className="detail-error container text-center">
        <h2>Vehicle Not Found</h2>
        <p>The vehicle you are looking for does not exist in our showroom database.</p>
        <Link to="/" className="btn btn-primary mt-4">Go Home</Link>
      </div>
    );
  }

  const isWishlisted = wishlist.some(item => item.bike?._id === vehicle._id || item._id === vehicle._id);

  const handleWishlistToggle = () => {
    if (isWishlisted) {
      const wishlistItem = wishlist.find(item => item.bike?._id === vehicle._id);
      removeFromWishlist(wishlistItem ? wishlistItem._id : vehicle._id);
    } else {
      addToWishlist(vehicle._id);
    }
  };

  const isCompared = compareList.some(item => item._id === vehicle._id);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="detail-page container">
      {/* Upper Layout: Image & Primary Details */}
      <div className="detail-main-info">
        <div className="detail-gallery glass-card">
          <div className="main-image">
            <img src={vehicle.image} alt={vehicle.name} />
          </div>
          {/* Mock Gallery */}
          <div className="gallery-thumbs">
            <img src={vehicle.image} alt="Thumb 1" className="active" />
            <img src="https://images.unsplash.com/photo-1609630875171-b1321377ee65" alt="Thumb 2" />
            <img src="https://images.unsplash.com/photo-1599819811279-d5ad9cccf838" alt="Thumb 3" />
            <img src="https://images.unsplash.com/photo-1590409055811-5762747161b4" alt="Thumb 4" />
          </div>
        </div>

        <div className="detail-specs-summary glass-card">
          <span className="brand-badge">{vehicle.brand}</span>
          <h1 className="vehicle-title">{vehicle.name}</h1>
          
          <div className="rating-badge">
            <FaStar className="star-icon" />
            <span>{vehicle.rating} / 5.0 Rating</span>
          </div>

          <div className="price-strip">
            <span className="label">Starting Price</span>
            <span className="price-val">{vehicle.price}</span>
          </div>

          <p className="description-text">{vehicle.description}</p>

          {vehicle.colors && vehicle.colors.length > 0 && (
            <div className="colors-section">
              <h4>Available Colors</h4>
              <div className="colors-list">
                {vehicle.colors.map((color, idx) => (
                  <span key={idx} className="color-tag">{color}</span>
                ))}
              </div>
            </div>
          )}

          <div className="cta-actions">
            <button className={`btn ${isWishlisted ? "btn-danger" : "btn-secondary"}`} onClick={handleWishlistToggle}>
              {isWishlisted ? <FaHeart /> : <FaRegHeart />}
              <span>{isWishlisted ? "Wishlisted" : "Add Wishlist"}</span>
            </button>

            <button className={`btn ${isCompared ? "btn-primary" : "btn-secondary"}`} onClick={() => toggleCompare(vehicle)}>
              <FaBalanceScale />
              <span>{isCompared ? "Remove Compare" : "Compare"}</span>
            </button>

            <button className="btn btn-secondary" onClick={handleShare}>
              <FaShareAlt />
              <span>{copied ? "Link Copied!" : "Share"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Specifications & Features Grid */}
      <div className="detail-grid">
        <div className="specs-box glass-card">
          <h3>Specifications</h3>
          <table className="specs-table">
            <tbody>
              {vehicle.engine && vehicle.engine !== "N/A" && (
                <tr>
                  <td>Engine Displacement</td>
                  <td>{vehicle.engine}</td>
                </tr>
              )}
              {vehicle.power && (
                <tr>
                  <td>Peak Power</td>
                  <td>{vehicle.power}</td>
                </tr>
              )}
              {vehicle.torque && (
                <tr>
                  <td>Max Torque</td>
                  <td>{vehicle.torque}</td>
                </tr>
              )}
              {vehicle.mileage && vehicle.mileage !== "N/A" && (
                <tr>
                  <td>Mileage (Certified)</td>
                  <td>{vehicle.mileage}</td>
                </tr>
              )}
              {vehicle.range && vehicle.range !== "N/A" && (
                <tr>
                  <td>Full Range (EV)</td>
                  <td>{vehicle.range}</td>
                </tr>
              )}
              {vehicle.topSpeed && (
                <tr>
                  <td>Top Speed</td>
                  <td>{vehicle.topSpeed}</td>
                </tr>
              )}
              {vehicle.weight && (
                <tr>
                  <td>Curb Weight</td>
                  <td>{vehicle.weight}</td>
                </tr>
              )}
              {vehicle.seatHeight && (
                <tr>
                  <td>Seat Height</td>
                  <td>{vehicle.seatHeight}</td>
                </tr>
              )}
              {vehicle.groundClearance && (
                <tr>
                  <td>Ground Clearance</td>
                  <td>{vehicle.groundClearance}</td>
                </tr>
              )}
              {vehicle.chargingTime && vehicle.chargingTime !== "N/A" && (
                <tr>
                  <td>Charging Time</td>
                  <td>{vehicle.chargingTime}</td>
                </tr>
              )}
              {vehicle.batteryCapacity && vehicle.batteryCapacity !== "N/A" && (
                <tr>
                  <td>Battery Capacity</td>
                  <td>{vehicle.batteryCapacity}</td>
                </tr>
              )}
              {vehicle.motorPower && vehicle.motorPower !== "N/A" && (
                <tr>
                  <td>Motor Power</td>
                  <td>{vehicle.motorPower}</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="features-box glass-card">
          <h3>Key Features</h3>
          <ul className="features-list">
            {vehicle.features?.map((feat, idx) => (
              <li key={idx}>
                <FaCheckCircle className="check-icon" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>

          {/* Pros & Cons Section */}
          <div className="pros-cons">
            <div className="pros-col">
              <h4>Pros</h4>
              <ul>
                {vehicle.pros?.map((pro, idx) => (
                  <li key={idx}><FaCheckCircle className="pro-icon" /> {pro}</li>
                ))}
              </ul>
            </div>
            <div className="cons-col">
              <h4>Cons</h4>
              <ul>
                {vehicle.cons?.map((con, idx) => (
                  <li key={idx}><FaTimesCircle className="con-icon" /> {con}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Detail;
