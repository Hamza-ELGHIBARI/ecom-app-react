import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import userApi from "../../../api/userApi";

export default function UserEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [activated, setActivated] = useState(false);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    loadUser();
  }, [id]);

  async function loadUser() {
    try {
      const res = await userApi.getUserById(id);
      setName(res.user.name);
      setEmail(res.user.email);
      setRole(res.user.role);
      setActivated(res.user.activated);
    } catch (err) {
      setError(err?.message || "Erreur lors du chargement");
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);

    if (!name || !email || !role) {
      setError("Tous les champs sont requis");
      return;
    }

    if (!email.includes("@")) {
      setError("Email invalide");
      return;
    }

    try {
      setSubmitting(true);
      await userApi.updateUser(id, { name, email, role, activated });
      navigate("/admin/users");
    } catch (err) {
      setError(err?.message || "Erreur lors de la mise à jour");
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) return <div className="p-8">Chargement...</div>;

  // Prevent editing default admin
  if (email === "admin@ecom.local") {
    return (
      <div className="p-8">
        <div className="bg-yellow-100 text-yellow-800 p-4 rounded">
          L'utilisateur admin par défaut ne peut pas être modifié
        </div>
        <Link to="/admin/users" className="mt-4 inline-block text-blue-600 hover:underline">
          Retour à la liste
        </Link>
      </div>
    );
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Modifier l'utilisateur</h1>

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
              placeholder="Nom complet"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Email (lecture seule)</label>
            <input
              type="email"
              value={email}
              disabled
              className="w-full border rounded px-3 py-2 bg-gray-100 text-gray-600"
            />
            <p className="text-xs text-gray-500 mt-1">L'email ne peut pas être modifié</p>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Rôle</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full border rounded px-3 py-2"
            >
              <option value="client">Client</option>
              <option value="deliveryman">Livreur</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              id="activated"
              checked={activated}
              onChange={(e) => setActivated(e.target.checked)}
              className="mr-3"
            />
            <label htmlFor="activated" className="font-semibold">
              Compte activé
            </label>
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
              to="/admin/users"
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
