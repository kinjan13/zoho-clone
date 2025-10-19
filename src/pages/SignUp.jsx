import React from "react";
import "./SignUp.css";

const SignUp = () => {
  return (
    <div className="signup-page">
      <h2>Create your Zoho Account</h2>
      <p>Sign up to access all Zoho apps</p>
      <input type="text" placeholder="Email address" />
      <input type="password" placeholder="Password" />
      <button>Sign Up</button>
    </div>
  );
};

export default SignUp;
