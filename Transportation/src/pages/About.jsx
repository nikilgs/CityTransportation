// src/components/About.jsx
import React from "react";
// import "../App.css";

const About = () => {
  return (
    <div className="about-page">
      <div className="about-container">
        <h1>About City Transportation Portal</h1>
        <p>
          The <strong>City Transportation Portal</strong> is designed to make
          travel easier for both residents and visitors. Our goal is to provide
          quick access to transportation details, real-time updates, and
          essential information in one place.
        </p>

        <h2>What You Can Do</h2>
        <ul>
          <li>📌 <strong>Transport Info</strong> – Find details about metro, buses, fares, and schedules.</li>
          <li>📌 <strong>Trip Planner</strong> – Plan your journey and choose the best route.</li>
          <li>📌 <strong>Projects</strong> – Stay updated on traffic and road development projects.</li>
          <li>📌 <strong>Feedback</strong> – Share your experiences to help us improve city travel.</li>
        </ul>

        <h2>Our Mission</h2>
        <p>
          We aim to reduce travel stress by offering transparent, reliable, and
          real-time transportation information. Whether you are commuting daily
          or exploring the city, this portal is your travel companion.
        </p>

        <h2>Contact Us</h2>
        <p>Email: support@citytransport.com | Phone: +91 98765 43210</p>
      </div>
    </div>
  );
};

export default About;
