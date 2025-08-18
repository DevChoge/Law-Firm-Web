import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";

function App() {
  return (
    <Router>
      <div className="app">
        {/* Navbar */}
        <nav style={{ backgroundColor: "blue", padding: "1rem" }}>
          <ul style={{ display: "flex", listStyle: "none", gap: "1rem", margin: 0 }}>
            <li><Link style={{ color: "white", textDecoration: "none" }} to="/">Home</Link></li>
            <li><Link style={{ color: "white", textDecoration: "none" }} to="/about">About</Link></li>     
            <li><Link style={{ color: "white", textDecoration: "none" }} to="/services">Services</Link></li>
            <li><Link style={{ color: "white", textDecoration: "none" }} to="/contact">Contact</Link></li> 
          </ul>
        </nav>

        {/* Page Content */}
        <div style={{ backgroundColor: "black", color: "white", minHeight: "100vh", padding: "2rem" }}>    
          <Routes>
            <Route path="/" element={<Home />} />   
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
