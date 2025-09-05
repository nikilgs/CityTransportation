import React, { useState, useEffect } from "react";

function TrafficProjects() {
  const [projects, setProjects] = useState([
    { name: "New Traffic Lights at Main Square", progress: 80 },
    { name: "Road Expanding at Highway 5", progress: 50 }
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setProjects(prev =>
        prev.map(p => ({
          ...p,
          progress: Math.min(p.progress + Math.random() * 2, 100)
        }))
      );
    }, 2000); 
    return () => clearInterval(interval);
  }, []);

  return (
    <section>
      <h2>Ongoing Traffic Projects</h2>
      <ul>
        {projects.map((p, i) => (
          <li key={i}>
            {p.name} - {p.progress.toFixed(0)}% complete
          </li>
        ))}
      </ul>
    </section>
  );
}

export default TrafficProjects;
