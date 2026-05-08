"use client";

import { useEffect, useState } from "react";

export default function Dashboard() {
  const [apps, setApps] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/applications/")
      .then((res) => res.json())
      .then((data) => setApps(data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>Dashboard</h1>

      {apps.length === 0 ? (
        <p>No applications found</p>
      ) : (
        apps.map((app: any, i) => (
          <div key={i} style={{ border: "1px solid #ccc", margin: 10, padding: 10 }}>
            <p><b>Resume:</b> {app.resume || "N/A"}</p>
            <p><b>AI Score:</b> {app.ai_score || "N/A"}</p>
            <p><b>Date:</b> {app.created_at || "N/A"}</p>
          </div>
        ))
      )}
    </div>
  );
}