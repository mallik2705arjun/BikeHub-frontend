import React, { useContext, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { AppContext } from "../context/AppContext";
import { FaTrash, FaPlus, FaBalanceScale, FaStar } from "react-icons/fa";
import "./Compare.css";

export const Compare = () => {
  const { compareList, toggleCompare, clearCompare } = useContext(AppContext);
  const [allVehicles, setAllVehicles] = useState([]);
  const [showDropdownIdx, setShowDropdownIdx] = useState(null);

  // Load all vehicles for the "+" search dropdown selector
  useEffect(() => {
    axios.get("http://localhost:5000/api/bikes")
      .then(res => setAllVehicles(res.data))
      .catch(console.error);
  }, []);

  const handleAddVehicle = (vehicle) => {
    toggleCompare(vehicle);
    setShowDropdownIdx(null);
  };

  const handleRemoveVehicle = (vehicle) => {
    toggleCompare(vehicle);
  };

  // List of comparison specifications to display
  const compareSpecs = [
    { label: "Price", key: "price" },
    { label: "Category", key: "category" },
    { label: "Engine Displacement", key: "engine" },
    { label: "Peak Power", key: "power" },
    { label: "Max Torque", key: "torque" },
    { label: "Mileage", key: "mileage" },
    { label: "Battery Capacity", key: "batteryCapacity" },
    { label: "EV Range", key: "range" },
    { label: "Charging Time", key: "chargingTime" },
    { label: "Top Speed", key: "topSpeed" },
    { label: "Curb Weight", key: "weight" },
    { label: "Seat Height", key: "seatHeight" },
    { label: "Ground Clearance", key: "groundClearance" }
  ];

  return (
    <div className="compare-page container">
      <div className="compare-header">
        <h1>
          <FaBalanceScale className="header-icon" />
          <span>Compare Vehicles</span>
        </h1>
        {compareList.length > 0 && (
          <button className="btn btn-secondary" onClick={clearCompare}>Clear All</button>
        )}
      </div>

      <div className="compare-table-container glass-card">
        <table className="compare-table">
          <thead>
            <tr>
              {/* Header column 1 (Spec labels) */}
              <th>
                <div className="spec-label-header">
                  Specifications
                </div>
              </th>

              {/* Header columns 2, 3, 4 (Compare cards / Plus selector) */}
              {[0, 1, 2].map(idx => {
                const vehicle = compareList[idx];
                return (
                  <th key={idx} className="compare-col-header">
                    {vehicle ? (
                      <div className="compare-card">
                        <button className="remove-btn" onClick={() => handleRemoveVehicle(vehicle)} title="Remove">
                          <FaTrash />
                        </button>
                        <div className="card-img">
                          <img src={vehicle.image} alt={vehicle.name} />
                        </div>
                        <span className="card-brand">{vehicle.brand}</span>
                        <h3 className="card-title">{vehicle.name}</h3>
                        <div className="rating">
                          <FaStar className="star-icon" /> {vehicle.rating} / 5.0
                        </div>
                        <Link to={`/vehicle/${vehicle._id}`} className="btn btn-primary btn-sm mt-4">Details</Link>
                      </div>
                    ) : (
                      <div className="add-vehicle-placeholder">
                        <button className="add-btn" onClick={() => setShowDropdownIdx(showDropdownIdx === idx ? null : idx)}>
                          <FaPlus />
                          <span>Add Vehicle</span>
                        </button>

                        {showDropdownIdx === idx && (
                          <div className="selector-dropdown glass">
                            <p className="dropdown-title">Select a Model</p>
                            <div className="dropdown-list">
                              {allVehicles
                                .filter(v => !compareList.some(item => item._id === v._id))
                                .map(v => (
                                  <div key={v._id} className="dropdown-item" onClick={() => handleAddVehicle(v)}>
                                    <span className="item-name">{v.name}</span>
                                    <span className="item-price">{v.price}</span>
                                  </div>
                                ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {compareSpecs.map((spec, specIdx) => (
              <tr key={specIdx}>
                {/* Spec Label */}
                <td className="spec-name">{spec.label}</td>

                {/* Values for each compared vehicle */}
                {[0, 1, 2].map(idx => {
                  const vehicle = compareList[idx];
                  return (
                    <td key={idx} className="spec-val">
                      {vehicle ? (vehicle[spec.key] || "N/A") : "-"}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
export default Compare;
