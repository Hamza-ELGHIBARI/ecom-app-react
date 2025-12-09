import { useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import orderApi from "../../api/orderApi";

export default function DeliveryMap() {
    const [search] = useSearchParams();
    const orderId = search.get("order");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [order, setOrder] = useState(null);
    const [map, setMap] = useState(null);
    const [driverPos, setDriverPos] = useState(null);
    // 1. Charger la commande
    useEffect(() => {
        async function loadOrder() {
            try {
                const res = await orderApi.getOrderById(orderId);
                setOrder(res.order);
            } catch (err) {
                setError("Produit introuvable");
            } finally {
                setLoading(false);
            }
        }
        loadOrder();
    }, [orderId]);

    // 2. Récupérer la localisation du livreur
    useEffect(() => {
        navigator.geolocation.getCurrentPosition(
            (pos) => {
                setDriverPos({
                    lat: pos.coords.latitude,
                    lng: pos.coords.longitude,
                });
            },
            () => alert("Impossible d'obtenir votre position.")
        );
    }, []);

    // 🔥 3. Initier la carte
    useEffect(() => {
        if (!order || !driverPos) return;

        const m = L.map("delivery-map").setView(
            [driverPos.lat, driverPos.lng],
            13
        );

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png").addTo(m);

        // Marker position du livreur
        L.marker([driverPos.lat, driverPos.lng], { title: "Votre position" }).addTo(m);

        // Marker destination
        L.marker([order.address.lat, order.address.lng], {
            title: order.address.label,
        }).addTo(m);

        setMap(m);
    }, [order, driverPos]);

    // 🔥 4. Tracer le chemin entre les deux points
    useEffect(() => {
        if (!map || !order || !driverPos) return;

        const url = `https://router.project-osrm.org/route/v1/driving/${driverPos.lng},${driverPos.lat};${order.address.lng},${order.address.lat}?overview=full&geometries=geojson`;

        fetch(url)
            .then((res) => res.json())
            .then((data) => {
                const coords = data.routes[0].geometry.coordinates.map((c) => [c[1], c[0]]);

                L.polyline(coords, { color: "blue", weight: 4 }).addTo(map);

                map.fitBounds(coords);
            });
    }, [map, order, driverPos]);

    if (loading) return <div className="p-8 text-center">Chargement...</div>;
    if (error) return <p className="p-4">Commande introuvable...</p>;
    return (
        <section className="max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold mb-4">Carte de livraison</h2>

            <div className="mb-4 text-sm text-gray-600">
                Commande sélectionnée :
                <span className="font-medium"> {order.id}</span>
            </div>

            <div id="delivery-map" className="h-[500px] rounded shadow border"></div>
        </section>
    );
}
