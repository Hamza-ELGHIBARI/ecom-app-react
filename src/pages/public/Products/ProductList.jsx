import PublicLayout from "../../../components/layout/PublicLayout";
import productApi from "../../../api/productApi";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
    loadProducts();
  }, []);

  async function loadProducts() {
    try {
      setLoading(true);
      setError(null);
      const res = await productApi.getProducts();
      setProducts(res.products);
    } catch (err) {
      setError(err?.message || "Erreur lors du chargement");
    } finally {
      setLoading(false);
    }
  }


  if (loading) return <div className="p-8 text-center">Chargement...</div>;
  return (
    <PublicLayout>
      {error && <div className="bg-red-100 text-red-700 p-4 rounded mb-4">{error}</div>}
      <h2 className="text-3xl font-bold mb-6">Nos Produits</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((p) => (
          <div key={p.id} className="border rounded-lg p-4 shadow hover:shadow-lg">
            <img
              src={p.image}
              alt={p.name}
              className="rounded mb-3"
            />
            <h3 className="font-semibold text-lg">{p.name}</h3>
            <p className="text-blue-600 font-bold">{p.price} DH</p>
            <Link
              to={`/products/${p.id}/details`}
              className="block mt-3 bg-blue-600 text-white p-2 rounded text-center"
            >
              Voir détails
            </Link>
          </div>
        ))}
      </div>
    </PublicLayout>
  );
}
