import PublicLayout from "../../../components/layout/PublicLayout";

export default function ProductList() {
  const products = [
    { id: 1, name: "Produit 1", price: 120 },
    { id: 2, name: "Produit 2", price: 90 },
    { id: 3, name: "Produit 3", price: 160 },
  ];

  return (
    <PublicLayout>
      <h2 className="text-3xl font-bold mb-6">Nos Produits</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((p) => (
          <div key={p.id} className="border rounded-lg p-4 shadow hover:shadow-lg">
            <img
              src={`https://via.placeholder.com/300x200`}
              alt={p.name}
              className="rounded mb-3"
            />
            <h3 className="font-semibold text-lg">{p.name}</h3>
            <p className="text-blue-600 font-bold">{p.price} DH</p>
            <a
              href={`/products/${p.id}`}
              className="block mt-3 bg-blue-600 text-white p-2 rounded text-center"
            >
              Voir détails
            </a>
          </div>
        ))}
      </div>
    </PublicLayout>
  );
}
