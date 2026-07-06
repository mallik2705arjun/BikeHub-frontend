import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AppProvider } from "./context/AppContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AIChatWidget from "./components/AIChatWidget";

// Pages
import Home from "./pages/Home";
import Listing from "./pages/Listing";
import Detail from "./pages/Detail";
import Compare from "./pages/Compare";
import Wishlist from "./pages/Wishlist";
import Login from "./pages/Login";

import "./App.css";

function App() {
  return (
    <AppProvider>
      <Router>
        <div className="app-container">
          <Navbar />
          <div className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/bikes" element={<Listing defaultCategory="Bike" />} />
              <Route path="/scooters" element={<Listing defaultCategory="Scooter" />} />
              <Route path="/electric" element={<Listing defaultFuelType="Electric" />} />
              <Route path="/vehicle/:id" element={<Detail />} />
              <Route path="/compare" element={<Compare />} />
              <Route path="/wishlist" element={<Wishlist />} />
              <Route path="/login" element={<Login />} />
            </Routes>
          </div>
          <AIChatWidget />
          <Footer />
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;
