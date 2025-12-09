import { MapContainer, TileLayer, Marker, useMapEvents, useMap } from "react-leaflet";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDelivery } from "../../../hooks/useDelivery";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import iconRetinaUrl from 'leaflet/dist/images/marker-icon-2x.png';
import iconUrl from 'leaflet/dist/images/marker-icon.png';
import shadowUrl from 'leaflet/dist/images/marker-shadow.png';

// Fix Leaflet default icon
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl,
  iconUrl,
  shadowUrl,
});

// Resize Handler ⇒ stable + sans erreur
function ResizeHandler() {
  const map = useMap();

  useEffect(() => {
    if (!map) return;

    const observer = new ResizeObserver(() => {
      map.invalidateSize();
    });

    const container = map.getContainer();
    observer.observe(container);

    return () => observer.disconnect();
  }, [map]);

  return null;
}

export default function ChooseAddressPage() {
  const { setAddress } = useDelivery();
  const [position, setPosition] = useState(null);
  const [label, setLabel] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  //Fonction Reverse Geocoding
  async function reverseGeocode(lat, lng) {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`
    );

    const data = await response.json();

    if (!data || !data.display_name) {
      setError("Aucune adresse trouvée pour cet endroit 🛑");
      setLabel("");
      return null;
    }

    setError("");
    return data.display_name;
  }

   function LocationMarker() {
    useMapEvents({
      async click(e) {
        const { lat, lng } = e.latlng;
        setPosition([lat, lng]);

        const addr = await reverseGeocode(lat, lng);
        if (addr) {
          setLabel(addr);
        }
      },
    });

    return position ? <Marker position={position} /> : null;
  }

  function confirm() {
    if (!position || !label.trim()) {
      setError("Veuillez choisir une adresse valide avant de continuer.");
      return;
    }

    setAddress({
      label,
      lat: position[0],
      lng: position[1],
    });

    navigate("/client/checkout");
  }
  async function useMyLocation() {
    if (!navigator.geolocation) {
      setError("La géolocalisation n'est pas supportée par votre navigateur.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;

        setPosition([lat, lng]);

        const addr = await reverseGeocode(lat, lng);
        if (addr) setLabel(addr);
      },
      () => setError("Impossible de récupérer votre position actuelle.")
    );
  }

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-6">Choisir une adresse de livraison</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        <div>
          <div className="rounded-lg overflow-hidden shadow border">
            <MapContainer
              center={[33.5731, -7.5898]}
              zoom={11}
              style={{ height: "450px", width: "100%" }}
            >
              <ResizeHandler />
              <TileLayer url="https://tiles.stadiamaps.com/tiles/osm_bright/{z}/{x}/{y}.png" />
              <LocationMarker />
            </MapContainer>
          </div>
        </div>

        <div className="bg-white p-4 border rounded shadow">
          <label className="block text-sm font-medium mb-2">Nom de l'adresse :</label>
          <input
            className="border rounded w-full px-3 py-2 mb-3"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            placeholder="Maison, Travail..."
          />

          {position && (
            <div className="p-3 bg-green-50 border border-green-300 rounded mb-4 text-sm">
              <strong>Lat :</strong> {position[0].toFixed(6)}<br />
              <strong>Lng :</strong> {position[1].toFixed(6)}
            </div>
          )}

          <button
            className="bg-blue-600 text-white px-4 py-2 rounded w-full mb-3"
            onClick={useMyLocation}
          >
            Utiliser ma position actuelle
          </button>
          <button
            onClick={confirm}
            disabled={!position || !label.trim()}
            className="bg-green-600 text-white px-4 py-2 rounded w-full disabled:opacity-40"
          >
            Passer au paiement
          </button>
        </div>

      </div>
    </div>
  );
}
