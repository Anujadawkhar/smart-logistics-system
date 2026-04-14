import { MapContainer, TileLayer, Marker, Popup, Polyline } from "react-leaflet";
import "leaflet/dist/leaflet.css";

// City coordinates
const coordinates = {
  Pune: [18.5204, 73.8567],
  Mumbai: [19.0760, 72.8777],
  Delhi: [28.7041, 77.1025],
  Bangalore: [12.9716, 77.5946],
  Chennai: [13.0827, 80.2707],
};

export default function MapView({ path }) {
  const routeCoords = path?.map((city) => coordinates[city]) || [];

  return (
    <div className="h-80 rounded-xl overflow-hidden bg-white shadow">
      <MapContainer center={[20.5937, 78.9629]} zoom={5} className="h-full">
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

        {/* Markers */}
        {path &&
          path.map((city, index) => (
            <Marker key={index} position={coordinates[city]}>
              <Popup>{city}</Popup>
            </Marker>
          ))}

        {/* Route line */}
        {routeCoords.length > 1 && (
          <Polyline positions={routeCoords} color="blue" />
        )}
      </MapContainer>
    </div>
  );
}