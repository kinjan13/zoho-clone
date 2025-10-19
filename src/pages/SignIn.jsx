import React from "react";
import "./SignIn.css";
import logo from "../assets/logo.png";
import signinImage from "../assets/signin-illustration.png";

import {
  FaGoogle,
  FaFacebook,
  FaLinkedin,
  FaTwitter,
  FaApple,
  FaGithub
} from "react-icons/fa";

const SignIn = () => {
  return (
    <div className="signin-container">
      <div className="signin-left">
        <img src={logo} alt="Zoho" className="signin-logo" />
        <h2>Sign in</h2>
        <p>to access Zoho Home</p>

        <input
          type="text"
          placeholder="Email address or mobile number"
          className="signin-input"
        />

        <button className="signin-btn">Next</button>

        <p className="signin-using">Sign in using</p>

       <div className="signin-icons">
  <FaGoogle />
  <FaFacebook />
  <FaLinkedin />
  <FaTwitter />
  <FaApple />
  <FaGithub />
</div>



        <p className="signup-link">
          Don’t have a Zoho account? <a href="/signup">Sign up now</a>
        </p>
      </div>

      <div className="signin-right">
        <img src={signinImage} alt="Passwordless sign-in" className="signin-illustration" />
        <h3>Passwordless sign-in</h3>
        <p>
          Move away from risky passwords and experience one-tap access to Zoho.
          Download and install OneAuth.
        </p>
        <button className="learn-more">Learn more</button>
      </div>
    </div>
  );
};

export default SignIn;
