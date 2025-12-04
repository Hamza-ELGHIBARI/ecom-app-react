import { useSearchParams } from "react-router-dom";

export default function DeliveryMap() {
    const [search] = useSearchParams();
    const order = search.get("order");

    return (
        <section className="max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold mb-4">Carte de livraison</h2>

            <div className="bg-white shadow rounded-lg p-4">
                <div className="mb-4 text-sm text-gray-600">Commande sélectionnée: <span className="font-medium">{order || "Aucune"}</span></div>

                <div className="h-72 bg-gray-100 rounded border flex items-center justify-center">
                    <div className="text-gray-400">Carte (placeholder)</div>
                </div>
            </div>
        </section>
    );
}
