import React, { useState, useEffect, useContext } from "react";
import { useLocation, Link } from "react-router-dom";
import axios from "axios";
import { AppContext } from "../context/AppContext";
import { FaSearch, FaFilter, FaHeart, FaRegHeart, FaBalanceScale, FaMotorcycle } from "react-icons/fa";
import "./Listing.css";

export const Listing = ({ defaultCategory = "", defaultFuelType = "" }) => {
  const { wishlist, addToWishlist, removeFromWishlist, toggleCompare, compareList } = useContext(AppContext);
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);

  // States
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [brands, setBrands] = useState([]);

  // Search & Filter States
  const [search, setSearch] = useState(queryParams.get("search") || "");
  const [selectedBrand, setSelectedBrand] = useState(queryParams.get("brand") || "");
  const [selectedCategory, setSelectedCategory] = useState(defaultCategory);
  const [fuelType, setFuelType] = useState(defaultFuelType);
  const [priceRange, setPriceRange] = useState("all");
  const [engineRange, setEngineRange] = useState("all");
  const [mileageRange, setMileageRange] = useState("all");
  const [sort, setSort] = useState("rating");

  // Load brands on mount and when category changes
  useEffect(() => {
    let url = "http://localhost:5000/api/brands?";
    if (defaultCategory) url += `category=${defaultCategory}&`;
    if (defaultFuelType) url += `fuelType=${defaultFuelType}`;
    
    axios.get(url)
      .then(res => setBrands(res.data))
      .catch(console.error);
  }, [defaultCategory, defaultFuelType]);

  // Whenever defaults change (e.g. user toggles between Bikes / Scooters / EVs)
  useEffect(() => {
    setSelectedCategory(defaultCategory);
    setFuelType(defaultFuelType);
  }, [defaultCategory, defaultFuelType]);

  // Sync state with URL query parameters when they change
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    setSelectedBrand(params.get("brand") || "");
    setSearch(params.get("search") || "");
  }, [location.search]);

  // Load vehicles on search/filter update
  useEffect(() => {
    const fetchVehicles = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (selectedBrand) params.append("brand", selectedBrand);
        if (selectedCategory) params.append("category", selectedCategory);
        if (fuelType) params.append("fuelType", fuelType);
        if (sort) params.append("sort", sort);
        
        // Parse Price range
        if (priceRange !== "all") {
          const [min, max] = priceRange.split("-");
          params.append("minPrice", min);
          if (max) params.append("maxPrice", max);
        }

        // Parse Engine CC range
        if (engineRange !== "all") {
          const [min, max] = engineRange.split("-");
          params.append("minEngine", min);
          if (max) params.append("maxEngine", max);
        }

        // Parse Mileage range
        if (mileageRange !== "all") {
          const [min, max] = mileageRange.split("-");
          params.append("minMileage", min);
          if (max) params.append("maxMileage", max);
        }

        // Call server
        const endpoint = search 
          ? `http://localhost:5000/api/search?q=${search}` 
          : `http://localhost:5000/api/bikes?${params.toString()}`;

        const res = await axios.get(endpoint);
        
        // If we did text search, client filters category/fuelType after retrieving for accuracy
        let data = res.data;
        if (search) {
          if (selectedCategory) {
            data = data.filter(item => item.category?.toLowerCase().includes(selectedCategory.toLowerCase()));
          }
          if (fuelType) {
            data = data.filter(item => item.fuelType?.toLowerCase() === fuelType.toLowerCase());
          }
        }

        setVehicles(data);
      } catch (error) {
        console.error("Error fetching vehicles:", error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchVehicles();
  }, [search, selectedBrand, selectedCategory, fuelType, priceRange, engineRange, mileageRange, sort]);

  const isWishlisted = (bikeId) => {
    return wishlist.some(item => item.bike?._id === bikeId || item._id === bikeId);
  };

  const handleWishlistToggle = (bikeId) => {
    if (isWishlisted(bikeId)) {
      const wishlistItem = wishlist.find(item => item.bike?._id === bikeId);
      removeFromWishlist(wishlistItem ? wishlistItem._id : bikeId);
    } else {
      addToWishlist(bikeId);
    }
  };

  const isCompared = (bikeId) => {
    return compareList.some(item => item._id === bikeId);
  };

  return (
    <div className="listing-page container">
      {/* Sidebar Filters */}
      <aside className="filters-sidebar glass">
        <div className="sidebar-header">
          <FaFilter />
          <h3>Filters</h3>
        </div>

        <div className="filter-group">
          <label>Brand</label>
          <select value={selectedBrand} onChange={e => setSelectedBrand(e.target.value)}>
            <option value="">All Brands</option>
            {brands.map((b, idx) => <option key={idx} value={b}>{b}</option>)}
          </select>
        </div>

        <div className="filter-group">
          <label>Price Range</label>
          <select value={priceRange} onChange={e => setPriceRange(e.target.value)}>
            <option value="all">All Prices</option>
            <option value="0-80000">Under ₹ 80,000</option>
            <option value="80000-150000">₹ 80,000 - ₹ 1.5 Lakhs</option>
            <option value="150000-300000">₹ 1.5 Lakhs - ₹ 3.0 Lakhs</option>
            <option value="300000">Above ₹ 3.0 Lakhs</option>
          </select>
        </div>

        {!fuelType && (
          <div className="filter-group">
            <label>Fuel Type</label>
            <select value={fuelType} onChange={e => setFuelType(e.target.value)}>
              <option value="">All Fuels</option>
              <option value="Petrol">Petrol</option>
              <option value="Electric">Electric</option>
            </select>
          </div>
        )}

        {fuelType !== "Electric" && (
          <>
            <div className="filter-group">
              <label>Engine Capacity</label>
              <select value={engineRange} onChange={e => setEngineRange(e.target.value)}>
                <option value="all">All Engine CC</option>
                <option value="0-125">Under 125 cc</option>
                <option value="125-250">125 cc - 250 cc</option>
                <option value="250-400">250 cc - 400 cc</option>
                <option value="400">Above 400 cc</option>
              </select>
            </div>

            <div className="filter-group">
              <label>Mileage</label>
              <select value={mileageRange} onChange={e => setMileageRange(e.target.value)}>
                <option value="all">All Mileages</option>
                <option value="50">Above 50 kmpl</option>
                <option value="40-50">40 - 50 kmpl</option>
                <option value="30-40">30 - 40 kmpl</option>
                <option value="0-30">Under 30 kmpl</option>
              </select>
            </div>
          </>
        )}
      </aside>

      {/* Main Listing Area */}
      <main className="listing-main">
        {/* Search & Sort Bar */}
        <div className="search-sort-bar glass">
          <div className="search-input-wrapper">
            <FaSearch className="search-icon" />
            <input 
              type="text" 
              placeholder="Search in these results..." 
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <div className="sort-wrapper">
            <label>Sort By:</label>
            <select value={sort} onChange={e => setSort(e.target.value)}>
              <option value="rating">Top Rated</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="newest">Latest Launches</option>
            </select>
          </div>
        </div>

        {/* Vehicle count */}
        <div className="results-count">
          Showing {vehicles.length} vehicles matching your criteria
        </div>

        {/* Grid cards */}
        {loading ? (
          <div className="spinner"></div>
        ) : vehicles.length === 0 ? (
          <div className="no-results glass-card text-center">
            <h3>No Vehicles Found</h3>
            <p>Try clearing some filters or searching for another model.</p>
          </div>
        ) : (
          <div className="grid-3">
            {vehicles.map(vehicle => (
              <div key={vehicle._id} className="vehicle-card glass-card">
                <div className="vehicle-img-container">
                  <img 
                    src={vehicle.image} 
                    alt={vehicle.name} 
                    referrerPolicy="no-referrer"
                    onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc'; }}
                  />
                  <span className="badge-cat">{vehicle.category}</span>
                </div>
                <div className="vehicle-content">
                  <div className="brand-header">
                    <span className="brand-label">{vehicle.brand}</span>
                    <div className="card-actions">
                      <button 
                        className={`action-icon-btn ${isWishlisted(vehicle._id) ? "active" : ""}`}
                        onClick={() => handleWishlistToggle(vehicle._id)}
                        title="Add to Wishlist"
                      >
                        {isWishlisted(vehicle._id) ? <FaHeart /> : <FaRegHeart />}
                      </button>
                      <button 
                        className={`action-icon-btn ${isCompared(vehicle._id) ? "active" : ""}`}
                        onClick={() => toggleCompare(vehicle)}
                        title="Compare"
                      >
                        <FaBalanceScale />
                      </button>
                    </div>
                  </div>

                  <h3 className="vehicle-name">{vehicle.name}</h3>
                  <p className="vehicle-desc">{vehicle.description}</p>

                  <div className="specs-strip">
                    {vehicle.engine && vehicle.engine !== "N/A" && <span>{vehicle.engine}</span>}
                    {vehicle.range && vehicle.range !== "N/A" && <span>Range: {vehicle.range}</span>}
                    <span>{vehicle.topSpeed}</span>
                  </div>

                  <div className="vehicle-meta">
                    <span className="price-tag">{vehicle.price}</span>
                    <Link to={`/vehicle/${vehicle._id}`} className="btn btn-primary">Details</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};
export default Listing;
