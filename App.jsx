import React, { useState, useEffect } from "react";
import "./App.css";
import Header from "./components/header";
import SearchBar from "./components/searchbar";
import ForecastCard from "./components/forecastcard";
import SatelliteView from "./components/satelliteview";

function App() {
  const [city, setCity] = useState("Delhi");
  const [forecast, setForecast] = useState(null);
  const [error, setError] = useState(null);
  const [showSatellite, setShowSatellite] = useState(false);

  useEffect(() => {
    async function fetchData() {
      try {
        setError(null);
        const resp = await fetch(
          `https://api.openaq.org/v2/measurements?limit=100&city=${encodeURIComponent(city)}&parameter[]=o3&parameter[]=no2&order_by=datetime&sort=desc`
        );
        if (!resp.ok) {
          throw new Error('Failed to fetch data');
        }
        const data = await resp.json();
        if (data.results && data.results.length > 0) {
          const transformedData = {
            results: data.results.reduce((acc, measurement) => {
              const existingLocation = acc.find(loc => loc.location === measurement.location);
              if (existingLocation) {
                existingLocation.measurements.push({
                  parameter: measurement.parameter,
                  value: measurement.value,
                  unit: measurement.unit,
                  lastUpdated: measurement.date.utc
                });
              } else {
                acc.push({
                  location: measurement.location,
                  measurements: [{
                    parameter: measurement.parameter,
                    value: measurement.value,
                    unit: measurement.unit,
                    lastUpdated: measurement.date.utc
                  }]
                });
              }
              return acc;
            }, [])
          };
          setForecast(transformedData);
        } else {
          setError('No data available for this city');
        }
      } catch (err) {
        console.error('Error fetching data:', err);
        setError('Failed to load forecast data. Please try a different city.');
      }
    }
    fetchData();
  }, [city]);

  return (
    <div className="app-container">
      <Header />
      <SearchBar onSearch={setCity} />
      <button className="satellite-toggle" onClick={() => setShowSatellite(!showSatellite)}>
        {showSatellite ? "Hide Satellite View" : "Show Satellite View"}
      </button>

      {showSatellite && <SatelliteView city={city} />}

      {error ? (
        <p className="error-text">{error}</p>
      ) : forecast ? (
        <ForecastCard data={forecast} city={city} />
      ) : (
        <p className="loading-text">Loading forecast data...</p>
      )}
    </div>
  );
}

export default App;
