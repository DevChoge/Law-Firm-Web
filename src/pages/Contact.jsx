import React from "react";

function Contact() {
  return (
    <div className="contact-page" style={{ color: "white", padding: "2rem" }}>
      <h1>We’re Here to Help</h1>
      <p>Our team is ready to assist you with any legal matter.</p>

      {/* Contact Form */}
      <form style={{ display: "flex", flexDirection: "column", maxWidth: "400px", gap: "1rem" }}>
        <input type="text" placeholder="Name" />
        <input type="email" placeholder="Email" />
        <input type="tel" placeholder="Phone" />
        <textarea placeholder="Message" rows="4"></textarea>
        <button style={{ background: "blue", color: "white", padding: "1rem", border: "none", cursor: "pointer" }}>
          Send Message
        </button>
      </form>

      {/* Direct Contact Info */}
      <div style={{ marginTop: "2rem" }}>
        <p>📞 Phone: +254 712 345 678</p>
        <p>📧 Email: contact@primelegalsolutions.com</p>
        <p>📍 Office Address: Prime Legal Tower, Nairobi CBD, Kenya</p>
        <p>Working Hours: Mon–Fri: 8AM–6PM | Sat: 9AM–1PM | Sun: Closed</p>
      </div>
    </div>
  );
}

export default Contact;
