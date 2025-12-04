import PublicLayout from "../../../components/layout/PublicLayout";

export default function ProductDetails() {
  const product = {
    id: 1,
    name: "Produit 1",
    price: 120,
    description: "Ceci est une description d’un produit étonnant.",
  };

  return (
    <PublicLayout>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <img
          src="https://via.placeholder.com/500x400"
          alt={product.name}
          className="rounded shadow"
        />

        <div>
          <h2 className="text-3xl font-bold">{product.name}</h2>
          <p className="text-blue-600 font-bold text-xl mt-3">
            {product.price} DH
          </p>

          <p className="mt-4 text-gray-700">{product.description}</p>

          <button className="mt-6 bg-green-600 text-white px-6 py-3 rounded hover:bg-green-700">
            Ajouter au panier
          </button>
        </div>
      </div>
    </PublicLayout>
  );
}
