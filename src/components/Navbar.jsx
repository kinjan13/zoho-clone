import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";
import logo from "../assets/logo.png";
import { FaChevronDown, FaSearch, FaGlobe } from "react-icons/fa";

const featuredProducts = [
  { name: "CRM", path: "/crm" },
  { name: "Mail", path: "/mail" },
  { name: "Books", path: "/books" },
  { name: "Analytics", path: "/people" },
];

const Navbar = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-left">
         <Link to="/">
        <img src={logo} alt="Logo" className="logo"  />
        </Link>

        <ul className="nav-links">
          <li 
            className="dropdown"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            Products <FaChevronDown className="icon" />
            {dropdownOpen && (
              <ul className="dropdown-menu">
                {featuredProducts.map((item) => (
                  <li key={item.name}>
                    <Link to={item.path}>{item.name}</Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
          <li>Enterprise</li>
          <li>Customers <FaChevronDown className="icon" /></li>
          <li>Partners <FaChevronDown className="icon" /></li>
          <li>Resources <FaChevronDown className="icon" /></li>
        </ul>
      </div>

      <div className="navbar-right">
        <FaSearch className="icon search" />
        <div className="lang">
          <FaGlobe className="icon globe" />
          <span>EN</span>
        </div>
        <Link to="/signin" className="sign-in">Sign In</Link>
        <Link to="/signup" className="sign-up">Sign Up</Link>
      </div>
    </nav>
  );
};

export default Navbar;
