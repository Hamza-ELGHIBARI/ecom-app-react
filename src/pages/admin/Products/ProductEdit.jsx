import { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import productApi from "../../../api/productApi";
import categoryApi from "../../../api/categoryApi";

export default function ProductEdit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [categories, setCategories] = useState([]);

  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
      async function loadProduct() {
    try {
      const res = await productApi.getProductById(id);
      setProduct(res.product);
    } catch (err) {
      setError("Produit introuvable");
    }
  }

  async function loadCategories() {
    try {
      const res = await categoryApi.getCategories();
      setCategories(res.categories);
    } catch (err) {
      setError("Impossible de charger les catégories");
    }
  }

    loadProduct();
    loadCategories();
  }, [id]);


  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);

    try {
      setLoading(true);

      await productApi.updateProduct(id, {
        name: product.name,
        description: product.description,
        price: parseFloat(product.price),
        stock: parseInt(product.stock),
        categoryId: product.category,
      });

      navigate("/admin/products");
    } catch (err) {
      setError(err?.message || "Erreur lors de la modification");
    } finally {
      setLoading(false);
    }
  }

  if (!product) {
    return <div className="p-6">Chargement...</div>;
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Modifier le produit</h1>

      <div className="bg-white rounded-lg shadow p-6 max-w-xl">
        {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Name */}
          <div>
            <label className="block text-sm font-semibold mb-2">Nom</label>
            <input
              type="text"
              value={product.name}
              onChange={(e) => setProduct({ ...product, name: e.target.value })}
              className="w-full border rounded px-3 py-2"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold mb-2">Description</label>
            <textarea
              value={product.description}
              onChange={(e) =>
                setProduct({ ...product, description: e.target.value })
              }
              className="w-full border rounded px-3 py-2"
              rows="4"
            />
          </div>

          {/* Price */}
          <div>
            <label className="block text-sm font-semibold mb-2">Prix</label>
            <input
              type="number"
              value={product.price}
              onChange={(e) =>
                setProduct({ ...product, price: e.target.value })
              }
              className="w-full border rounded px-3 py-2"
              step="0.01"
            />
          </div>

          {/* Stock */}
          <div>
            <label className="block text-sm font-semibold mb-2">Stock</label>
            <input
              type="number"
              value={product.stock}
              onChange={(e) =>
                setProduct({ ...product, stock: e.target.value })
              }
              className="w-full border rounded px-3 py-2"
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-semibold mb-2">Catégorie</label>
            <select
              value={product.category}
              onChange={(e) =>
                setProduct({ ...product, category: e.target.value })
              }
              className="w-full border rounded px-3 py-2"
            >
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              disabled={loading}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:bg-gray-400"
            >
              {loading ? "Enregistrement..." : "Enregistrer"}
            </button>

            <Link
              to="/admin/products"
              className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
            >
              Annuler
            </Link>
          </div>

        </form>
      </div>
    </div>
  );
}
