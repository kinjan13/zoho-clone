import React from "react";
import { Link } from "react-router-dom";
import logo from "../../assets/Books-logo.png";
import videoBg from "../../assets/books-bg.mp4"; 
import "./Books.css";

const Books = () => {
  return (
    <div className="books-page">
      {/* 1. Navbar */}
      <nav className="books-navbar">
        <div className="navbar-left">
          <Link to="/">
            <img src={logo} alt="Logo" className="logo" />
          </Link>
        </div>

        {/* Right-hand menu items */}
        <ul className="nav-links navbar-right">
          <li><Link to="/">Features</Link></li>
          <li><Link to="/">Pricing</Link></li>
          <li><Link to="/">Solution</Link></li>
          <li><Link to="/">Customers</Link></li>
          <li><Link to="/">Partner with us</Link></li>
          <li><Link to="/">Resources</Link></li>
        </ul>
      </nav>

      {/* 2. Hero Section */}
      <section className="books-hero">
        {/* ✅ Background video */}
        <video autoPlay loop muted playsInline className="background-video">
          <source src={videoBg} type="video/mp4" />
          
        </video>

        {/* ✅ Light white overlay */}
        <div className="overlay"></div>

        {/* Foreground Content */}
        <div className="books-content">
          <h1 className="yellow-text">Comprehensive</h1>
          <h1 className="black-text">
            accounting platform for growing businesses
          </h1>
          <p>
            Manage end-to-end accounting—from banking & e-invoicing to
            inventory & payroll <br />
            with the best accounting software in India.
          </p>
          <div className="button-group">
            <Link to="/consultant" className="btn-primary">
              Talk to a Consultant
            </Link>
            <Link to="/requestdemo" className="demo-btn">
              Request a Demo
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Books;
