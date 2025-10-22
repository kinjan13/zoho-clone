import React from "react";
import { Link } from "react-router-dom";
import logo from "../../assets/analytic-logo.png";
import "./People.css";

import sampleVideo from "../../assets/analytic-bg.mp4"; // 🎥 replace with your video file

const People = () => {
  const roles = [
    {
      icon: "📊",
      title: "Data analysts",
      desc: "Transform raw data into actionable insights with ease. Our platform offers visualization tools to uncover trends and make data-driven decisions.",
    },
    {
      icon: "💼",
      title: "Business users",
      desc: "Access critical information effortlessly with a user-friendly interface. Get data quickly to enhance decision-making and productivity.",
    },
    {
      icon: "💡",
      title: "Data engineers",
      desc: "Seamlessly integrate and manage data pipelines. Ensure high-quality datasets are ready for analysis and insights.",
    },
    {
      icon: "🧠",
      title: "Data scientists",
      desc: "Build ML models with AutoML or Python studio. Train, deploy, and manage models for deep data-driven innovation.",
    },
  ];

  return (
    <div className="people-page">
      {/* Navbar */}
      <nav className="books-navbar">
        <div className="navbar-left">
          <Link to="/">
            <img src={logo} alt="Logo" className="logo" />
          </Link>
        </div>

        <ul className="nav-links navbar-right">
          <li><Link to="/">Features</Link></li>
          <li><Link to="/">Pricing</Link></li>
          <li><Link to="/">Solution</Link></li>
          <li><Link to="/">Customers</Link></li>
          <li><Link to="/">Partner with us</Link></li>
          <li><Link to="/">Resources</Link></li>
        </ul>
      </nav>

      {/* Analyze Section */}
      <section className="analyze-section">
        <div className="analyze-content">
          <h1>Empower Your Business with Deep Analytics</h1>
          <p>
            Discover insights hidden in your data and transform the way your team
            makes decisions.
          </p>
        </div>
        <div className="analyze-video">
          <video autoPlay loop muted playsInline>
            <source src={sampleVideo} type="video/mp4" />
          </video>
        </div>
      </section>

      {/* NEW: Analytics Roles Section */}
      <section className="analytics-section">
        <h2>Designed to Democratize Analytics for All</h2>
        <div className="roles-grid">
          {roles.map((role, index) => (
            <div key={index} className="role-card">
              <div className="role-icon">{role.icon}</div>
              <h3>{role.title}</h3>
              <p>{role.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default People;
