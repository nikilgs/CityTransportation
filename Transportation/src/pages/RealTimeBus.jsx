import React, { useState, useEffect } from "react";


function RealTimeBus() {
  const [vehicles, setVehicles] = useState([
    { id: 1, type: "Bus", x: 10, y: 20, speed: 30, dx: 1, dy: 1, route: "A-B" },
    { id: 2, type: "Bus", x: 50, y: 70, speed: 40, dx: -1, dy: 1, route: "B-C" },
    { id: 3, type: "Metro", x: 20, y: 50, speed: 60, dx: 1, dy: -1, route: "C-D" },
    { id: 4, type: "Metro", x: 70, y: 10, speed: 55, dx: -1, dy: 1, route: "D-A" },
    { id: 5, type: "Bike", x: 30, y: 40, speed: 15, dx: 1, dy: 1, route: "E-F" },
    { id: 6, type: "Bike", x: 80, y: 90, speed: 20, dx: -1, dy: -1, route: "F-G" },
  ]);

  const [running, setRunning] = useState(true);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    if (!running) return;

    const interval = setInterval(() => {
      setVehicles(prev =>
        prev.map(vehicle => ({
          ...vehicle,
          x: (vehicle.x + vehicle.dx * Math.random() * 5) % 100,
          y: (vehicle.y + vehicle.dy * Math.random() * 5) % 100,
        }))
      );
    }, 1000);

    return () => clearInterval(interval);
  }, [running]);

  const filteredVehicles = vehicles.filter(
    v =>
      v.type.toLowerCase().includes(filter.toLowerCase()) ||
      v.id.toString().includes(filter) ||
      v.route.toLowerCase().includes(filter.toLowerCase())
  );

  const getIcon = type => {
    if (type === "Bus") return "🚌";
    if (type === "Metro") return "🚇";
    if (type === "Bike") return "🚲";
  };

  return (
    <section className="real-time-transport">
      <h2>Real-Time Transport Tracker</h2>

      <div className="controls">
        <button onClick={() => setRunning(!running)}>
          {running ? "Pause Simulation" : "Resume Simulation"}
        </button><br />
        <input
          type="text"
          placeholder="Search ID, Route, or Type"
          value={filter}
          onChange={e => setFilter(e.target.value)}
        />
      </div>

      <div className="map">
        {filteredVehicles.map(vehicle => (
          <div
  key={vehicle.id}
  className={`vehicle ${vehicle.type.toLowerCase()}`}
  style={{ left: `${vehicle.x}%`, top: `${vehicle.y}%` }}
>
  {getIcon(vehicle.type)}{vehicle.id}
  <div className="tooltip">
    ID: {vehicle.id} <br />
    Type: {vehicle.type} <br />
    Speed: {vehicle.speed} km/h <br />
    Route: {vehicle.route}
  </div>
</div>

          
        ))}
      </div>
    </section>
  );
}

export default RealTimeBus;
