import axios from "axios";

const API = axios.create({
  baseURL: "https://bikehub-backend-9u6h.onrender.com/api",
});

export const fetchBikes = (params) => API.get("/bikes", { params });
export const fetchBikeById = (id) => API.get(`/bikes/${id}`);
export const searchBikes = (q) => API.get(`/search?q=${q}`);
export const fetchBrands = () => API.get("/brands");
export const fetchWishlist = () => API.get("/wishlist");
export const addToWishlist = (bikeId) => API.post("/wishlist", { bikeId });
export const removeFromWishlist = (id) => API.delete(`/wishlist/${id}`);
export const askAi = (prompt) => API.post("/chat", { prompt });

// Admin calls
export const addBike = (bikeData) => API.post("/bikes", bikeData);
export const updateBike = (id, bikeData) => API.put(`/bikes/${id}`, bikeData);
export const deleteBike = (id) => API.delete(`/bikes/${id}`);
export const fetchImages = (q) => API.get(`/images?q=${q}`);

export default API;
