function Home() {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="overlay">
          <h1>Expert Legal Solutions for Every Challenge</h1>
          <p>
            At Prime Legal Solutions, we combine deep legal expertise with a
            client-first approach to deliver results you can trust.
          </p>
          <button className="cta-btn">Book Your Free Consultation</button>
        </div>
      </section>

      {/* Highlights */}
      <section className="highlights">
        <h2>Why Choose Us</h2>
        <div className="cards">
          <div className="card">15+ Years of Combined Legal Experience</div>
          <div className="card">Over 500 Clients Served</div>
          <div className="card">Specialized in 6 Key Practice Areas</div>
          <div className="card">Nationwide Legal Reach</div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="quick-links">
        <h2>Quick Links</h2>
        <ul>
          <li>Corporate & Commercial Law</li>
          <li>Family & Divorce Law</li>
          <li>Criminal Defense</li>
          <li>Real Estate Law</li>
          <li>Immigration Law</li>
          <li>Book a Free Consultation</li>
        </ul>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <h2>What Our Clients Say</h2>
        <div className="testimonial-list">
          <blockquote>“Prime Legal Solutions handled my case with professionalism and care.” — Grace M.</blockquote>
          <blockquote>“Their attention to detail and commitment to justice is unmatched.” — Daniel K.</blockquote>
          <blockquote>“From the first meeting, I knew I was in good hands.” — Sarah O.</blockquote>
        </div>
      </section>
    </div>
  );
}

export default Home;
