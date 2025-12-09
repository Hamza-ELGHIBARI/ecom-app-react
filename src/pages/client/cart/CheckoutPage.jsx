import { createOrder } from "../../../api/orderApi";
import useAuth from "../../../hooks/useAuth";
import { useCart } from "../../../hooks/useCart";
import { useDelivery } from "../../../hooks/useDelivery";

export default function CheckoutPage() {
  const { items, total, clearCart } = useCart();
  const { address } = useDelivery();
  const { user } = useAuth();

  async function pay() {
    const { order } = await createOrder({
      userId: user.id,
      items,
      deliveryAddress: address,
    });

    clearCart();
    alert("Commande créée !");
  }

  if (!address) return <div>Aucune adresse. Retournez choisir une adresse.</div>;

  return (
    <section className="max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Paiement</h2>

      <div className="mb-4 p-3 border rounded">
        <h4 className="font-semibold">Adresse de livraison</h4>
        <p>{address.label}</p>
        <p>Lat: {address.lat.toFixed(5)} - Lng: {address.lng.toFixed(5)}</p>
      </div>

      <div className="bg-white shadow rounded-lg p-6">
        {items.map((item) => (
          <div key={item.id} className="py-2 flex justify-between">
            <span>{item.name}</span>
            <span>{(item.qty * item.price).toFixed(2)} DH</span>
          </div>
        ))}

        <div className="mt-4 font-bold text-lg">
          Total : {total.toFixed(2)} DH
        </div>

        <button
          className="mt-4 bg-green-600 text-white px-4 py-2 rounded"
          onClick={pay}
        >
          Payer
        </button>
      </div>
    </section>
  );
}
