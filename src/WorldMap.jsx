import React from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
} from "react-simple-maps";

// Mapa mundial simplificado
const geoUrl =
  "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

export default function WorldMap() {
  return (
    <ComposableMap
      projection="geoMercator"
      projectionConfig={{ scale: 80 }}
      style={{ width: "100%", height: "100%", left: 0, top: 0 }}
    >
      <Geographies geography={geoUrl}>
        {({ geographies }) =>
          geographies.map((geo) => (
            <Geography
              key={geo.rsmKey}
              geography={geo}
              style={{
                default: { fill: "#D6D6DA", stroke: "#FFF", strokeWidth: 0.5 },
                hover: { fill: "#F53" },
                pressed: { fill: "#E42" },
              }}
              onClick={() => alert(`País: ${geo.properties.name}`)}
            />
          ))
        }
      </Geographies>
    </ComposableMap>
  );
}
