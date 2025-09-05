import React, { useState } from "react";
import { FaBus, FaBicycle } from "react-icons/fa";
import { MdDirectionsSubway } from "react-icons/md";

function TripPlanner() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [time, setTime] = useState("");
  const [recommendations, setRecommendations] = useState([]);

  const handleRecommendation = () => {
    if (!from || !to || !time) {
      setRecommendations(["Please fill in all fields."]);
      return;
    }

    const hour = new Date(time).getHours();
    let options = [];

    if (hour >= 7 && hour <= 9) {
      options = [
        { icon: <MdDirectionsSubway />, name: "Metro" },
        { icon: <FaBicycle />, name: "Bike" },
        { icon: <FaBus />, name: "Bus" },
      ];
    } else if (hour >= 17 && hour <= 19) {
      options = [
        { icon: <MdDirectionsSubway />, name: "Metro" },
        { icon: <FaBicycle />, name: "Bike" },
        { icon: <FaBus />, name: "Bus" },
      ];
    } else {
      options = [
        { icon: <FaBus />, name: "Bus" },
        { icon: <MdDirectionsSubway />, name: "Metro" },
        { icon: <FaBicycle />, name: "Bike" },
      ];
    }

    setRecommendations(options);
  };

  return (
    <div className="trip-planner">
      <h2>Plan Your Trip</h2>
      <input placeholder="From" value={from} onChange={e => setFrom(e.target.value)} />
      <input placeholder="To" value={to} onChange={e => setTo(e.target.value)} />
      <input type="datetime-local" value={time} onChange={e => setTime(e.target.value)} />
      <button onClick={handleRecommendation}>Get Recommendation</button>

      {recommendations.length > 0 && (
        <div className="recommendation-list">
          <h3>Recommended Transport</h3>
          <ul>
            {recommendations.map((rec, index) => (
              <li key={index} style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                {rec.icon} {rec.name}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default TripPlanner;
