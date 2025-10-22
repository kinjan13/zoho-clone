// File: src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import CRM from "./components/Featured/CRM";
import Mail from "./components/Featured/Mail";
import Books from "./components/Featured/Books";
import People from "./components/Featured/People";
import RequestDemo from "./components/Featured/RequestDemo";
function Layout() {
  const location = useLocation();

  // Paths where navbar should NOT appear
  const hideNavbarPaths = ["/signin", "/signup"];

  return (
    <>
      {/* Show Navbar only if current path is NOT in hideNavbarPaths */}
      {!hideNavbarPaths.includes(location.pathname) && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/crm" element={<CRM />} />
        <Route path="/mail" element={<Mail />} />
        <Route path="/books" element={<Books />} />
        <Route path="/requestdemo" element={<RequestDemo />} />
        <Route path="/people" element={<People />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <Router>
      <Layout />
    </Router>
  );
}

export default App;
