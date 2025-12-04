import { Link } from "react-router-dom";

export default function CartPage() {
	// Static cart items
	const items = [
		{ id: 1, name: "T-shirt E-Shop", price: 19.99, qty: 2 },
		{ id: 2, name: "Casquette", price: 12.5, qty: 1 },
	];

	const subtotal = items.reduce((s, it) => s + it.price * it.qty, 0);

	return (
			<section className="max-w-4xl mx-auto">
				<h2 className="text-2xl font-bold mb-4">Votre panier</h2>

				<div className="bg-white shadow rounded-lg p-4">
					{items.map((item) => (
						<div key={item.id} className="flex items-center justify-between py-3 border-b last:border-b-0">
							<div>
								<div className="font-semibold">{item.name}</div>
								<div className="text-sm text-gray-500">Quantité: {item.qty}</div>
							</div>
							<div className="font-medium">${(item.price * item.qty).toFixed(2)}</div>
						</div>
					))}

					<div className="flex justify-between items-center mt-4">
						<div className="text-lg font-semibold">Sous-total</div>
						<div className="text-lg font-bold">${subtotal.toFixed(2)}</div>
					</div>

					<div className="mt-6 flex gap-3">
						<Link to="/client/checkout" className="bg-blue-600 text-white px-4 py-2 rounded">Passer au paiement</Link>
						<Link to="/products" className="border px-4 py-2 rounded">Continuer vos achats</Link>
					</div>
				</div>
			</section>
	);
}

