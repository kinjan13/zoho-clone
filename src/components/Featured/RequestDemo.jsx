import React, { useState } from "react";
import "./RequestDemo.css";
import { motion } from "framer-motion";

const RequestDemo = () => {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    country: "",
    datetime: "",
    language: "",
    requirements: "",
    captcha: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("✨ Thank you! Your demo request has been submitted successfully.");
    console.log(formData);
  };

  return (
    <motion.div
      className="demo-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7 }}
    >
      {/* Left Section - Testimonial */}
      <motion.div
        className="testimonial-section"
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.7 }}
      >
        <h3>Here's what our customers are saying about us</h3>
        <div className="testimonial-card">
          <p>
            <i>
              Zoho Books is the right platform for our business. The
              customization features and approval workflows make it very
              convenient for our team. In fact, I have recommended Zoho Books to
              many people around me—they are using it and are very happy, saving
              considerable time in their business processes.
            </i>
          </p>
          <h4>HARSHIT AGGARWAL</h4>
          <span>CANVALABS SOLUTIONS PRIVATE LIMITED</span>
        </div>

        <div className="ratings">
          <p>Rated by the best</p>
          <div className="rating-logos">
            <div className="logo">⭐ GetApp 4.4/5</div>
            <div className="logo">⭐ Capterra 4.4/5</div>
            <div className="logo">⭐ G2 4.5/5</div>
          </div>
        </div>
      </motion.div>

      {/* Right Section - Form */}
      <motion.div
        className="form-section"
        initial={{ x: 50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.7 }}
      >
        <h2>Request a Demo</h2>
        <form onSubmit={handleSubmit}>
          <div className="input-grid">
            <input
              type="text"
              name="name"
              placeholder="Name *"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="company"
              placeholder="Company Name *"
              value={formData.company}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-grid">
            <input
              type="email"
              name="email"
              placeholder="Work Email *"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <input
              type="tel"
              name="phone"
              placeholder="Phone No *"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-grid">
            <select
              name="country"
              value={formData.country}
              onChange={handleChange}
              required
            >
              <option value="">Country *</option>
              <option>India</option>
              <option>USA</option>
              <option>UK</option>
              <option>Canada</option>
            </select>
            <input
              type="datetime-local"
              name="datetime"
              value={formData.datetime}
              onChange={handleChange}
              required
            />
          </div>

          <select
            name="language"
            value={formData.language}
            onChange={handleChange}
            required
          >
            <option value="">Demo Language *</option>
            <option>English</option>
            <option>Hindi</option>
          </select>

          <textarea
            name="requirements"
            placeholder="Requirements *"
            value={formData.requirements}
            onChange={handleChange}
            required
          ></textarea>

          <div className="captcha-row">
            <div className="captcha">ef7ndd</div>
            <input
              type="text"
              name="captcha"
              placeholder="Enter the captcha *"
              value={formData.captcha}
              onChange={handleChange}
              required
            />
          </div>

          <p className="privacy">
            By submitting this form, you agree to the processing of personal
            data according to our{" "}
            <a href="#">Privacy Policy</a>.
          </p>

          <motion.button
            type="submit"
            className="submit-btn"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            Submit
          </motion.button>
        </form>
      </motion.div>
    </motion.div>
  );
};

export default RequestDemo;
