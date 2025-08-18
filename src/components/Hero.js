import React from "react";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-overlay">
        <h1>Expert Legal Solutions for Every Challenge</h1>
        <p>Your trusted partner in navigating legal complexities.</p>
        <button className="cta-btn">Book Your Free Consultation</button>
      </div>
    </section>
  );
};

export default Hero;
