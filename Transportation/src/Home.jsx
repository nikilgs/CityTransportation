import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Feedback from "./pages/Feedback.jsx";
import RealTimeBus from "./pages/RealTimeBus.jsx";
import TrafficProjects from "./pages/TrafficProjects.jsx";
import About from "./pages/About.jsx";
import TransportInfo from "./pages/TransportInfo.jsx";
import TripPlanner from "./pages/TripPlanner.jsx";


function Home() {
  return (
    <Router>
      <div className="app-shell">
        <Navbar />
        <div className="content">
         <Routes>
            <Route path="/" element={<About />} />
            <Route path="/tripplanner" element={<TripPlanner />} />
            <Route path="/realtimebus" element={<RealTimeBus />} />
            <Route path="/trafficprojects" element={<TrafficProjects />} />
            <Route path="/transportinfo" element={<TransportInfo />} />
            <Route path="/feedback" element={<Feedback />} />
         </Routes>

        </div>  
      </div>
    </Router>
  );
}

export default Home;