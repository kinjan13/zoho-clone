import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";
import bgVideo from "../assets/home-bg.mp4"; // 🎥 Your background video

const Home = () => {
  return (
    <div className="home-container">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="background-video"
      >
        <source src={bgVideo} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Overlay for readability */}
      <div className="overlay"></div>

      {/* Page Content */}
      <div className="content-wrapper">
        {/* Left Column: Hero */}
        <div className="hero-column">
          <h1>Your life's work, powered by our life's work</h1>
          <p className="feature-card-text">
            A unique and powerful software suite to transform the way you work.
            Designed for businesses of all sizes, built by a company that values your privacy.
          </p>
          <div className="hero-buttons">
            <Link to="/signup" className="btn-primary">Get Started for Free</Link>
          </div>
        </div>

        {/* Right Column: Featured */}
        <div className="features-column">
          <h2>Featured Products</h2>
          <div className="feature-cards">
            <Link to="/crm" className="card">
              <h3>CRM</h3>
              <p className="feature-card-text" >Organize your sales and boost revenue.</p>
            </Link>
            <Link to="/mail" className="card">
              <h3>Mail</h3>
              <p className="feature-card-text">Professional email for your business.</p>
            </Link>
            <Link to="/books" className="card">
              <h3>Books</h3>
              <p className="feature-card-text">Manage accounting and invoices easily.</p>
            </Link>
            <Link to="/people" className="card">
              <h3>Analytics</h3>
              <p className="feature-card-text">Streamline HR and employee management.</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
