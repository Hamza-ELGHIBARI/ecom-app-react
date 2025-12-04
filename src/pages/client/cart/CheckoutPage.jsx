import { Link } from "react-router-dom";

export default function CheckoutPage() {
	return (
			<section className="max-w-3xl mx-auto">
				<h2 className="text-2xl font-bold mb-4">Paiement</h2>

				<div className="bg-white shadow rounded-lg p-6">
					<div className="mb-4">
						<label className="block text-sm font-medium text-gray-700">Nom complet</label>
						<input className="mt-1 block w-full border rounded px-3 py-2" placeholder="Jean Dupont" />
					</div>

					<div className="mb-4">
						<label className="block text-sm font-medium text-gray-700">Adresse</label>
						<input className="mt-1 block w-full border rounded px-3 py-2" placeholder="1 rue Exemple, 75000" />
					</div>

					<div className="mb-4">
						<label className="block text-sm font-medium text-gray-700">Informations de carte</label>
						<input className="mt-1 block w-full border rounded px-3 py-2" placeholder="4111 1111 1111 1111" />
					</div>

					<div className="flex justify-between items-center">
						<Link to="/client/cart" className="underline text-sm">Retour au panier</Link>
						<button className="bg-green-600 text-white px-4 py-2 rounded">Payer</button>
					</div>
				</div>
			</section>
	);
}

