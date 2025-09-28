import React, { useEffect, useState } from "react";
import Scene from "./Scene";
import "./index.css";

export default function App() {
  const [sensor, setSensor] = useState(null);

  useEffect(() => {
    const ws = new WebSocket("ws://127.0.0.1:8000/ws");
    ws.onopen = () => console.log("✅ WebSocket connected");
    ws.onmessage = (evt) => {
      try {
        const data = JSON.parse(evt.data);
        console.log("📡 Received:", data); // debug log
        setSensor(data);
      } catch (e) {
        console.error("Parse error:", e);
      }
    };
    ws.onclose = () => console.log("❌ WebSocket disconnected");
    return () => ws.close();
  }, []);

  return (
    <div style={{ width: "100vw", height: "100vh" }}>
      <Scene status={sensor?.anomaly ? "alert" : "ok"} />
      <div className="sensor-panel">
        <h4>Live Sensor Data</h4>
        {sensor ? (
          <pre>{JSON.stringify(sensor, null, 2)}</pre>
        ) : (
          <p>Waiting for data...</p>
        )}
      </div>
    </div>
  );
}
