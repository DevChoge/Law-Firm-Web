import React from "react";

function Services() {
  return (
    <div className="services-page" style={{ color: "white", padding: "2rem" }}>
      <h1>Our Practice Areas</h1>
      <ul>
        <li>Corporate & Commercial Law – Contracts, mergers, compliance</li>
        <li>Family & Divorce Law – Divorce, custody, adoption</li>
        <li>Criminal Defense – Protecting your rights</li>
        <li>Real Estate & Property Law – Transactions, disputes, leases</li>
        <li>Immigration Law – Visas, residency, citizenship</li>
        <li>Contracts & Agreements – Drafting and enforcement</li>
      </ul>
      <button style={{ background: "blue", color: "white", padding: "1rem 2rem", border: "none", cursor: "pointer", marginTop: "2rem" }}>
        Book Your Free Consultation
      </button>
    </div>
  );
}

export default Services;
