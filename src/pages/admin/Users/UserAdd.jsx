import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import userApi from "../../../api/userApi";

export default function UserAdd() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("deliveryman"); // Default to deliveryman
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);

    if (!name || !email || !password) {
      setError("Tous les champs sont requis");
      return;
    }

    if (password.length < 6) {
      setError("Le mot de passe doit contenir au moins 6 caractères");
      return;
    }

    // Basic email validation
    if (!email.includes("@")) {
      setError("Email invalide");
      return;
    }

    try {
      setLoading(true);
      await userApi.createUser({ name, email, password, role });
      navigate("/admin/users");
    } catch (err) {
      setError(err?.message || "Erreur lors de la création");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Ajouter un utilisateur</h1>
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
            <label className="block text-sm font-semibold mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border rounded px-3 py-2"
              placeholder="email@example.com"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Mot de passe</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border rounded px-3 py-2"
              placeholder="Min 6 caractères"
            />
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
            <p className="text-xs text-gray-500 mt-2">
              💡 Les admins et livreurs sont auto-activés. Les clients doivent confirmer leur email.
            </p>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              disabled={loading}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:bg-gray-400"
            >
              {loading ? "Création..." : "Créer"}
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
