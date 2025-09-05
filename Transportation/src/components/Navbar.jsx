import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { FaHome, FaBus, FaBicycle, FaProjectDiagram, FaInfoCircle, FaCommentDots } from "react-icons/fa";
import { MdDirectionsSubway } from "react-icons/md";
import "../App.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <nav className="navbar">
      <h2 className="logo">🚍 City Transportation Portal</h2>
      
      {/* Hamburger for mobile */}
      <div className="hamburger" onClick={toggleMenu}>
        <div className={`line ${menuOpen ? "open" : ""}`}></div>
        <div className={`line ${menuOpen ? "open" : ""}`}></div>
        <div className={`line ${menuOpen ? "open" : ""}`}></div>
      </div>

      <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
        <li><NavLink to="/" end><FaHome /> About</NavLink></li>
        <li><NavLink to="/tripplanner"><MdDirectionsSubway /> Set Your Trip</NavLink></li>
        <li><NavLink to="/realtimebus"><FaBus /> Real TimeBus</NavLink></li>
        <li><NavLink to="/trafficprojects"><FaProjectDiagram /> TrafficProjects</NavLink></li>
        <li><NavLink to="/transportinfo"><FaInfoCircle /> Transportinfo</NavLink></li>
        <li><NavLink to="/feedback"><FaCommentDots /> Feedback</NavLink></li>
      </ul>
    </nav>
  );
}

export default Navbar;
