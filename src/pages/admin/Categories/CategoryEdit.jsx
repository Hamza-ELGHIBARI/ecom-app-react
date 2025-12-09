import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import categoryApi from "../../../api/categoryApi";

export default function CategoryEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    loadCategory();
  }, [id]);

  async function loadCategory() {
    try {
      const res = await categoryApi.getCategoryById(id);
      setName(res.category.name);
      setDescription(res.category.description);
    } catch (err) {
      setError(err?.message || "Erreur lors du chargement");
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);

    if (!name || !description) {
      setError("Tous les champs sont requis");
      return;
    }

    try {
      setSubmitting(true);
      await categoryApi.updateCategory(id, { name, description });
      navigate("/admin/categories");
    } catch (err) {
      setError(err?.message || "Erreur lors de la mise à jour");
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) return <div className="p-8">Chargement...</div>;

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Modifier la catégorie</h1>

      <div className="bg-white rounded-lg shadow p-6 max-w-md">
        {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold mb-2">Nom</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border rounded px-3 py-2"
              placeholder="Nom de la catégorie"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full border rounded px-3 py-2"
              placeholder="Description"
              rows="4"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              disabled={submitting}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:bg-gray-400"
            >
              {submitting ? "Mise à jour..." : "Mettre à jour"}
            </button>
            <Link
              to="/admin/categories"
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
