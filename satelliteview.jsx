import React from "react";

export default function SatelliteView({ city }) {
  const mapUrl = `https://www.google.com/maps/embed/v1/view?key=YOUR_GOOGLE_MAPS_API_KEY&zoom=6&center=28.6,77.2`;
  // Replace center dynamically if you have lat/lon data for the searched city.

  return (
    <div className="satellite-container">
      <iframe
        title="satellite-map"
        src={mapUrl}
        allowFullScreen
        loading="lazy"
      ></iframe>
    </div>
  );
}
