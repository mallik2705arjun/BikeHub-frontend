import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { FaSearch, FaChevronLeft, FaChevronRight, FaStar, FaAward, FaBolt } from "react-icons/fa";
import "./Home.css";

export const Home = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [brands, setBrands] = useState([]);
  const [latestBikes, setLatestBikes] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();

  const heroSlides = [
    {
      title: "Find Your Perfect Two-Wheeler",
      subtitle: "Discover, Compare, and Save your favorites on BikeHub AI.",
      image: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc"
    },
    {
      title: "Next-Gen Electric Mobility",
      subtitle: "Explore premium electric bikes & scooters from Ather, Ola, and Revolt.",
      image: "https://images.unsplash.com/photo-1590409055811-5762747161b4"
    },
    {
      title: "AI-Powered Bike Recommendations",
      subtitle: "Chat with our Gemini assistant to find the perfect commuter, cruiser, or sportbike.",
      image: "https://images.unsplash.com/photo-1599819811279-d5ad9cccf838"
    }
  ];

  const brandLogos = {
    "Bajaj": "https://t2.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://www.bajajauto.com&size=128",
    "Hero": "https://t2.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://www.heromotocorp.com&size=128",
    "Honda": "https://t2.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://www.honda2wheelersindia.com&size=128",
    "KTM": "https://t2.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://www.ktm.com&size=128",
    "Kawasaki": "https://t2.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://www.kawasaki.com&size=128",
    "Royal Enfield": "https://t2.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://www.royalenfield.com&size=128",
    "Suzuki": "https://t2.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://www.suzukimotorcycle.co.in&size=128",
    "TVS": "https://t2.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://www.tvsmotor.com&size=128",
    "Triumph": "https://t2.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://www.triumphmotorcycles.in&size=128",
    "Yamaha": "https://t2.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://www.yamaha-motor-india.com&size=128",
    "Ola": "https://t2.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://www.olaelectric.com&size=128",
    "Ather": "https://t2.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://www.atherenergy.com&size=128"
  };

  useEffect(() => {
    // Auto-advance slides
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    // Load brands that have bikes
    axios.get("http://localhost:5000/api/brands?category=Bike")
      .then(res => setBrands(res.data))
      .catch(console.error);

    // Load recent launches
    axios.get("http://localhost:5000/api/bikes?sort=newest")
      .then(res => setLatestBikes(res.data.slice(0, 4)))
      .catch(console.error);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/bikes?search=${searchQuery}`);
    }
  };

  const nextSlide = () => setCurrentSlide((currentSlide + 1) % heroSlides.length);
  const prevSlide = () => setCurrentSlide((currentSlide - 1 + heroSlides.length) % heroSlides.length);

  return (
    <div className="home-page">
      {/* Background Image Slider Hero */}
      <div className="hero-slider">
        {heroSlides.map((slide, index) => (
          <div key={index} className={`slide ${index === currentSlide ? "active" : ""}`} style={{ backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.5), rgba(11,15,25,1)), url(${slide.image})` }}>
            <div className="slide-content container">
              <h1 className="slide-title">{slide.title}</h1>
              <p className="slide-subtitle">{slide.subtitle}</p>
            </div>
          </div>
        ))}
        <button className="slider-nav prev" onClick={prevSlide}><FaChevronLeft /></button>
        <button className="slider-nav next" onClick={nextSlide}><FaChevronRight /></button>

        {/* Global Search Bar */}
        <div className="search-bar-container container">
          <form className="search-bar glass" onSubmit={handleSearchSubmit}>
            <FaSearch className="search-icon" />
            <input 
              type="text" 
              placeholder="Search by model, brand (e.g. Honda Activa, Ola S1, Royal Enfield)..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
            <button type="submit" className="btn btn-primary">Search</button>
          </form>
        </div>
      </div>

      {/* Brands Grid */}
      <section className="brands-section container">
        <h2 className="section-title text-center">Popular Brands</h2>
        <div className="brands-grid">
          {brands.slice(0, 16).map((brand, idx) => (
            <Link key={idx} to={`/bikes?brand=${brand}`} className="brand-card glass-card">
              <div className="brand-logo-container">
                {brandLogos[brand] ? (
                  <img 
                    src={brandLogos[brand]} 
                    alt={`${brand} logo`} 
                    referrerPolicy="no-referrer"
                    onError={(e) => { e.target.style.display='none'; }}
                  />
                ) : (
                  <div className="brand-placeholder">{brand.charAt(0)}</div>
                )}
              </div>
              <h3>{brand}</h3>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Launches */}
      <section className="featured-section container">
        <div className="section-header">
          <h2 className="section-title">Latest Launches</h2>
          <Link to="/bikes" className="btn btn-secondary">View All</Link>
        </div>
        <div className="grid-4">
          {latestBikes.map(bike => (
            <div key={bike._id} className="bike-card glass-card">
              <div className="bike-img-container">
                <img 
                  src={bike.image} 
                  alt={bike.name} 
                  referrerPolicy="no-referrer"
                  onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc'; }}
                />
                <span className="badge-cat">{bike.category}</span>
              </div>
              <div className="bike-info">
                <span className="brand-label">{bike.brand}</span>
                <h3 className="bike-name">{bike.name}</h3>
                <p className="bike-desc">{bike.description}</p>
                <div className="bike-meta">
                  <span className="price-tag">{bike.price}</span>
                  <Link to={`/vehicle/${bike._id}`} className="btn btn-primary btn-sm">Details</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* AI Assistant Banner */}
      <section className="ai-banner container">
        <div className="ai-banner-content glass">
          <div className="ai-banner-text">
            <h2>Not sure which two-wheeler to buy?</h2>
            <p>Our smart Gemini AI assistant helps you compare, find mileage, recommend models, and clarify specifications instantly.</p>
            <div className="ai-banner-badges">
              <span><FaBolt /> Best cruiser under 3 Lakhs</span>
              <span><FaAward /> Apache vs KTM Duke</span>
              <span><FaStar /> Best mileage scooter</span>
            </div>
          </div>
          <div className="ai-banner-action">
            <button className="btn btn-primary" onClick={() => window.scrollTo(0, document.body.scrollHeight)}>
              Chat with AI Assistant
            </button>
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="reviews-section container">
        <h2 className="section-title text-center">What Our Customers Say</h2>
        <div className="reviews-grid">
          <div className="review-card glass-card">
            <div className="stars"><FaStar/><FaStar/><FaStar/><FaStar/><FaStar/></div>
            <p>"BikeHub AI helped me pick the perfect commuter. The comparison tool and AI advisor are incredibly spot-on!"</p>
            <span className="author">- Rakesh Sharma, Pune</span>
          </div>
          <div className="review-card glass-card">
            <div className="stars"><FaStar/><FaStar/><FaStar/><FaStar/><FaStar/></div>
            <p>"I was confused between Ather 450X and Ola S1 Pro. The side-by-side comparison page clarified the charging times and range perfectly."</p>
            <span className="author">- Priya Nair, Bangalore</span>
          </div>
          <div className="review-card glass-card">
            <div className="stars"><FaStar/><FaStar/><FaStar/><FaStar/><FaStar/></div>
            <p>"Simple, clean interface. I can search bikes by brand in one click and check top speed values instantly."</p>
            <span className="author">- Amit Verma, Delhi</span>
          </div>
        </div>
      </section>
    </div>
  );
};
export default Home;
