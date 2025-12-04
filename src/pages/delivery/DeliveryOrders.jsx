import { Link } from "react-router-dom";
import DeliveryLayout from "../../components/layout/DeliveryLayout";

export default function DeliveryOrders() {
    const deliveries = [
        { id: "del_001", address: "12 rue Exemple, 75001", status: "En cours", customer: "Jean Dupont" },
        { id: "del_002", address: "45 avenue Test, 75008", status: "Livré", customer: "Marie Curie" },
    ];

    return (
        <section className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold mb-4">Commandes à livrer</h2>

            <div className="bg-white shadow rounded-lg p-4">
                {deliveries.map((d) => (
                    <div key={d.id} className="flex items-center justify-between py-3 border-b last:border-b-0">
                        <div>
                            <div className="font-semibold">{d.customer}</div>
                            <div className="text-sm text-gray-500">{d.address}</div>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="text-sm text-gray-700">{d.status}</div>
                            <Link to={`map?order=${d.id}`} className="text-blue-600 underline">Voir sur la carte</Link>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
