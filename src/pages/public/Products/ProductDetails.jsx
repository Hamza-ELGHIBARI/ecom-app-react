import PublicLayout from "../../../components/layout/PublicLayout";
import productApi from "../../../api/productApi";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useCart } from "../../../hooks/useCart";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    async function loadProduct() {
      try {
        const res = await productApi.getProductById(id);
        setProduct(res.product);
      } catch (err) {
        setError("Produit introuvable");
      } finally {
        setLoading(false);
      }
    }
    loadProduct();
  }, [id]);
  console.log("here");
  if (loading) return <div className="p-8 text-center">Chargement...</div>;

  return (
    <PublicLayout>
      {error && <div className="bg-red-100 text-red-700 p-4 rounded mb-4">{error}</div>}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <img src={product.image} alt={product.name} className="rounded shadow" />
        <div>
          <h2 className="text-3xl font-bold">{product.name}</h2>
          <p className="text-blue-600 font-bold text-xl mt-3">{product.price} DH</p>
          <p className="mt-4 text-gray-700">{product.description}</p>

          <button
            onClick={() => addToCart(product)}
            className="mt-6 bg-green-600 text-white px-6 py-3 rounded hover:bg-green-700"
          >
            Ajouter au panier
          </button>
        </div>
      </div>
    </PublicLayout>
  );
}