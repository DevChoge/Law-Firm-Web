import React from "react";

function About() {
  return (
    <div className="about-page" style={{ color: "white", padding: "2rem" }}>
      <h1>About Us</h1>
      <p>
        At Prime Legal Solutions, we believe that justice is not just about the law — it’s about people.
        Founded on integrity, transparency, and excellence, our firm has built a reputation for delivering results that matter.
      </p>
      <p>
        With a dedicated team of experienced attorneys, we combine modern legal strategies with a personal approach.
        Whether in the courtroom or during negotiations, we fight for the best possible outcome for our clients.
      </p>

      <h2>Mission</h2>
      <p>To provide accessible, effective, and innovative legal solutions tailored to each client’s unique needs.</p>

      <h2>Vision</h2>
      <p>To be recognized as a leading legal partner trusted for our expertise, ethics, and commitment to justice.</p>

      <h2>Core Values</h2>
      <ul>
        <li>Integrity in every case we handle</li>
        <li>Confidentiality as the cornerstone of trust</li>
        <li>Excellence through meticulous preparation</li>
        <li>Client-First Approach in every interaction</li>
      </ul>
    </div>
  );
}

export default About;
