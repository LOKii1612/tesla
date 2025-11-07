import React from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css'; // CRITICAL: Import Leaflet's CSS
import './ChargerMap.css';

// --- BASE COORDINATES (Major US Hubs for Concentration) ---
const usCityCoordinates = [
  { lat: 40.7128, lng: -74.0060, city: "New York" },
  { lat: 34.0522, lng: -118.2437, city: "Los Angeles" },
  { lat: 41.8781, lng: -87.6298, city: "Chicago" },
  { lat: 29.7604, lng: -95.3698, city: "Houston" },
  { lat: 39.9526, lng: -75.1652, city: "Philadelphia" },
  { lat: 33.4484, lng: -112.0740, city: "Phoenix" },
  { lat: 32.7767, lng: -96.7970, city: "Dallas" },
  { lat: 37.7749, lng: -122.4194, city: "San Francisco" },
  { lat: 30.2672, lng: -97.7431, city: "Austin" },
  { lat: 39.7684, lng: -86.1580, city: "Indianapolis" },
  { lat: 35.2271, lng: -80.8431, city: "Charlotte" },
  { lat: 39.7392, lng: -104.9903, city: "Denver" },
  { lat: 38.9072, lng: -77.0369, city: "Washington D.C." },
  { lat: 42.3601, lng: -71.0589, city: "Boston" },
  { lat: 47.6062, lng: -122.3321, city: "Seattle" },
  { lat: 28.5383, lng: -81.3792, city: "Orlando" },
  { lat: 34.7465, lng: -92.2896, city: "Little Rock" },
  { lat: 33.7490, lng: -84.3880, city: "Atlanta" },
  { lat: 45.5231, lng: -122.6765, city: "Portland" },
  { lat: 35.4676, lng: -97.5164, city: "Oklahoma City" },
];

// Helper function to generate high-density mock data (1500+ points)
const generateDenseChargerData = (baseCities, count = 1500) => {
  const data = [];
  let id = 0;
  
  for (let i = 0; i < count; i++) {
    const base = baseCities[Math.floor(Math.random() * baseCities.length)]; 
    
    // Use a wider random offset (up to 4 degrees) to cover large regions
    const latOffset = (Math.random() * 8) - 4; 
    const lngOffset = (Math.random() * 8) - 4; 
    
    data.push({
      position: [base.lat + latOffset, base.lng + lngOffset],
      // 65% chance of being a Supercharger (Red Dot) to match the visual ratio
      type: Math.random() < 0.65 ? 'supercharger' : 'destination', 
      id: id++
    });
  }
  return data;
};

const denseChargerData = generateDenseChargerData(usCityCoordinates, 1600);


// Component to handle the 'Find Me' button functionality (simplified)
function LocationFinder() {
  const map = useMap();

  const handleFindMe = () => {
    map.locate().on('locationfound', function(e) {
        map.setView(e.latlng, 10);
    });
  };

  // return (
  //   <div className="map-controls">
  //       <button onClick={handleFindMe} className="find-me-button">
  //           🧭 Find Me
  //       </button>
  //       <button className="fullscreen-button">
            
  //       </button>
  //   </div>
  // );
}

const ChargerMap = () => {
  const position = [39.8283, -98.5795]; 
  const initialZoom = 4;

  return (
    <div className="map-wrapper">
      <MapContainer 
        className="charger-map" 
        center={position} 
        zoom={initialZoom} 
        
        // --- INTERACTION CONFIGURATION (Keeps map control separate from page scroll) ---
        scrollWheelZoom={false} 
        touchZoom={false}       
        doubleClickZoom={false} 
        boxZoom={true}
        bounceAtZoomLimits={false}
        
        minZoom={3} 
        maxBounds={[
            [0, -180], 
            [60, 180]   
        ]}
      >
        <TileLayer
          attribution='&copy; <a href="https://stadiamaps.com/">Stadia Maps</a> | <a href="https://openmaptiles.org/" target="_blank">OpenMapTiles</a>'
          url="https://tiles.stadiamaps.com/tiles/alidade_smooth/{z}/{x}/{y}{r}.png"
        />
        
        {/* Render all the charger dots (now 1600+ points) */}
        {denseChargerData.map((charger) => (
          <CircleMarker 
            key={charger.id} 
            center={charger.position}
            radius={3.5} 
            pathOptions={{ 
                className: charger.type === 'supercharger' ? 'red-dot' : 'grey-dot',
                weight: 0,
                opacity: 1,
                fillOpacity: 1
            }}
          >
            <Popup>
              {charger.type === 'supercharger' ? 'Tesla Supercharger' : 'Destination Charger'}
            </Popup>
          </CircleMarker>
        ))}

        <LocationFinder />
        
      </MapContainer>
    </div>
  );
};

export default ChargerMap;