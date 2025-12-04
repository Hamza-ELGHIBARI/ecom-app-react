import { useParams, Link } from "react-router-dom";

export default function OrderDetails() {
	const { id } = useParams();

	// Static example data
	const order = {
		id,
		date: "2025-11-01",
		items: [
			{ id: 1, name: "T-shirt E-Shop", qty: 2, price: 19.99 },
			{ id: 2, name: "Casquette", qty: 1, price: 12.5 },
		],
		total: 52.48,
		status: "Livré",
	};

	return (
			<section className="max-w-4xl mx-auto">
				<h2 className="text-2xl font-bold mb-4">Détails de la commande {order.id}</h2>

				<div className="bg-white shadow rounded-lg p-4">
					<div className="mb-3 text-sm text-gray-600">Date : {order.date}</div>
					<div className="mb-3 text-sm text-gray-600">Statut : {order.status}</div>

					<div className="border-t pt-3">
						{order.items.map((it) => (
							<div key={it.id} className="flex justify-between py-2">
								<div>
									<div className="font-medium">{it.name}</div>
									<div className="text-sm text-gray-500">Quantité: {it.qty}</div>
								</div>
								<div className="font-medium">${(it.price * it.qty).toFixed(2)}</div>
							</div>
						))}
					</div>

					<div className="flex justify-between items-center mt-4">
						<div className="font-semibold">Total</div>
						<div className="text-lg font-bold">${order.total.toFixed(2)}</div>
					</div>

					<div className="mt-4">
						<Link to="/client/orders" className="underline text-sm">Retour aux commandes</Link>
					</div>
				</div>
			</section>
	);
}

