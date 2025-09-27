import React from "react";

export default function ForecastCard({ data, city }) {
  const measurements = data?.results?.[0]?.measurements || [];

  const o3 = measurements.find((m) => m.parameter === "o3");
  const no2 = measurements.find((m) => m.parameter === "no2");

  return (
    <div className="forecast-card">
      <h2>{city}</h2>
      <div className="pollutants">
        <div className="pollutant">
          <h3>O₃</h3>
          <p>{o3 ? `${o3.value} ${o3.unit}` : "Data N/A"}</p>
        </div>
        <div className="pollutant">
          <h3>NO₂</h3>
          <p>{no2 ? `${no2.value} ${no2.unit}` : "Data N/A"}</p>
        </div>
      </div>
    </div>
  );
}
