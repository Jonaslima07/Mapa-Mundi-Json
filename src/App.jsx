import React from "react";
import WorldMap from "./WorldMap";

export default function App() {
  return (
    <div style={{ width: "100%", height: "100vh" }}>
      <h1 style={{ textAlign: "center" }}>Mapa Interativo</h1>
      <WorldMap />
    </div>
  );
}
