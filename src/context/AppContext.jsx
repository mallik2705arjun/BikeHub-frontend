import React, { createContext, useState, useEffect } from "react";
import axios from "axios";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "dark");
  const [wishlist, setWishlist] = useState([]);
  const [compareList, setCompareList] = useState([]);
  const [loading, setLoading] = useState(false);

  // Sync theme with HTML attribute
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  // Fetch Wishlist from MongoDB on mount
  useEffect(() => {
    fetchWishlist();
  }, []);

  const fetchWishlist = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/wishlist");
      setWishlist(res.data);
    } catch (error) {
      console.error("Error fetching wishlist:", error.message);
    }
  };

  const toggleTheme = () => {
    setTheme(prev => prev === "dark" ? "light" : "dark");
  };

  const addToWishlist = async (bikeId) => {
    try {
      setLoading(true);
      const res = await axios.post("http://localhost:5000/api/wishlist", { bikeId });
      setWishlist(prev => [...prev, res.data]);
    } catch (error) {
      console.error("Error adding to wishlist:", error.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  };

  const removeFromWishlist = async (wishlistIdOrBikeId) => {
    try {
      setLoading(true);
      await axios.delete(`http://localhost:5000/api/wishlist/${wishlistIdOrBikeId}`);
      setWishlist(prev => prev.filter(item => item._id !== wishlistIdOrBikeId && item.bike?._id !== wishlistIdOrBikeId));
    } catch (error) {
      console.error("Error removing from wishlist:", error.message);
    } finally {
      setLoading(false);
    }
  };

  const toggleCompare = (vehicle) => {
    setCompareList(prev => {
      const exists = prev.find(item => item._id === vehicle._id);
      if (exists) {
        return prev.filter(item => item._id !== vehicle._id);
      } else {
        if (prev.length >= 3) {
          alert("You can compare up to 3 vehicles at once.");
          return prev;
        }
        return [...prev, vehicle];
      }
    });
  };

  const clearCompare = () => {
    setCompareList([]);
  };

  return (
    <AppContext.Provider value={{
      theme,
      toggleTheme,
      wishlist,
      addToWishlist,
      removeFromWishlist,
      compareList,
      toggleCompare,
      clearCompare,
      loading
    }}>
      {children}
    </AppContext.Provider>
  );
};
