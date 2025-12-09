import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import productApi from "../../../api/productApi";
import categoryApi from "../../../api/categoryApi";

export default function ProductAdd() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [categories, setCategories] = useState([]);

  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // Load categories for dropdown
  useEffect(() => {
    loadCategories();
  }, []);

  async function loadCategories() {
    try {
      const res = await categoryApi.getCategories();
      setCategories(res.categories);
    } catch (err) {
      setError("Impossible de charger les catégories");
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);

    if (!name || !description || !price || !categoryId) {
      setError("Tous les champs obligatoires doivent être remplis");
      return;
    }

    try {
      setLoading(true);

      await productApi.createProduct({
        name,
        description,
        price: parseFloat(price),
        stock: parseInt(stock || 0),
        categoryId,
      });

      navigate("/admin/products");
    } catch (err) {
      setError(err?.message || "Erreur lors de l'ajout du produit");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Ajouter un produit</h1>

      <div className="bg-white rounded-lg shadow p-6 max-w-xl">
        {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Name */}
          <div>
            <label className="block text-sm font-semibold mb-2">Nom *</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border rounded px-3 py-2"
              placeholder="Nom du produit"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold mb-2">Description *</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full border rounded px-3 py-2"
              rows="4"
              placeholder="Description du produit"
            />
          </div>

          {/* Price */}
          <div>
            <label className="block text-sm font-semibold mb-2">Prix *</label>
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full border rounded px-3 py-2"
              placeholder="0.00"
              step="0.01"
            />
          </div>

          {/* Stock */}
          <div>
            <label className="block text-sm font-semibold mb-2">Stock</label>
            <input
              type="number"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              className="w-full border rounded px-3 py-2"
              placeholder="0"
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-semibold mb-2">Catégorie *</label>
            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="w-full border rounded px-3 py-2"
            >
              <option value="">Sélectionner...</option>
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
              {loading ? "Création..." : "Créer"}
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
