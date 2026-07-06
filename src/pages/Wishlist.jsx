import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import { FaHeart, FaTrash, FaBalanceScale } from "react-icons/fa";
import "./Wishlist.css";

export const Wishlist = () => {
  const { wishlist, removeFromWishlist, toggleCompare, compareList } = useContext(AppContext);

  const isCompared = (bikeId) => {
    return compareList.some(item => item._id === bikeId);
  };

  return (
    <div className="wishlist-page container">
      <div className="wishlist-header">
        <h1>
          <FaHeart className="header-icon" />
          <span>My Wishlist</span>
        </h1>
        <p className="subtitle">You have {wishlist.length} items saved in your wishlist</p>
      </div>

      {wishlist.length === 0 ? (
        <div className="empty-wishlist glass-card text-center">
          <h3>Your Wishlist is Empty</h3>
          <p>Browse our showroom inventory and click the heart icon on your favorite vehicles to save them here.</p>
          <Link to="/bikes" className="btn btn-primary mt-4">Browse Vehicles</Link>
        </div>
      ) : (
        <div className="wishlist-grid">
          {wishlist.map(item => {
            const bike = item.bike;
            if (!bike) return null;

            return (
              <div key={item._id} className="wishlist-card glass-card">
                <div className="card-image">
                  <img src={bike.image} alt={bike.name} />
                  <span className="badge-cat">{bike.category}</span>
                </div>
                <div className="card-content">
                  <span className="brand-label">{bike.brand}</span>
                  <h3 className="bike-title">{bike.name}</h3>
                  <p className="price-tag">{bike.price}</p>
                  
                  <div className="actions-strip">
                    <Link to={`/vehicle/${bike._id}`} className="btn btn-primary btn-sm">Details</Link>
                    
                    <button 
                      className={`action-btn ${isCompared(bike._id) ? "active" : ""}`}
                      onClick={() => toggleCompare(bike)}
                      title="Compare"
                    >
                      <FaBalanceScale />
                    </button>

                    <button 
                      className="action-btn delete"
                      onClick={() => removeFromWishlist(item._id)}
                      title="Remove"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
export default Wishlist;
