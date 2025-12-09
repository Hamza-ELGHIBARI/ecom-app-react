import { Link } from "react-router-dom";
import orderApi from "../../api/orderApi";
import { useEffect, useState } from "react";
import { TfiPackage } from "react-icons/tfi";
import { BsTelephone } from "react-icons/bs";

export default function DeliveryOrders() {

    const [deliveries, setDeliveries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    useEffect(() => {
        loadDeliveries();
    }, []);

    async function loadDeliveries() {
        try {
            setLoading(true);
            setError(null);
            const res = await orderApi.getDeliveryOrders();
            setDeliveries(res.orders);
        } catch (err) {
            setError(err?.message || "Erreur lors du chargement");
        } finally {
            setLoading(false);
        }
    }

    if (loading)
        return <div className="p-8 text-center">Chargement...</div>;
    if (error)
        return <div className="bg-red-100 text-red-700 p-4 rounded mb-4">{error}</div>;
    return (
        <section className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold mb-4">Commandes à livrer</h2>
            <div className="bg-white shadow rounded-lg p-4">
                {deliveries.map((d) => (
                    <div key={d.id} className="flex items-center justify-between py-3 border-b last:border-b-0">
                        <div>
                            <div className="flex items-center gap-2">
                                <TfiPackage />
                                <span className="font-semibold ">{d.customer.name}</span>
                            </div>
                            <div className="flex items-center gap-2" >
                                <BsTelephone />
                                <span className="font-thin text-gray-600">
                                    {d.customer.telephone}
                                </span>
                            </div>

                            <div className="text-sm text-gray-500">{d.address.label}</div>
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
