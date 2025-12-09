import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import userApi from "../../../api/userApi";

export default function UsersList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filterRole, setFilterRole] = useState("all");

  useEffect(() => {
    loadUsers();
  }, []);

  async function loadUsers() {
    try {
      setLoading(true);
      setError(null);
      const res = await userApi.getAllUsers();
      setUsers(res.users);
    } catch (err) {
      setError(err?.message || "Erreur lors du chargement");
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(userId, email) {
    if (email === "admin@ecom.local") {
      setError("Impossible de supprimer l'utilisateur admin par défaut");
      return;
    }

    if (!window.confirm("Êtes-vous sûr de vouloir supprimer cet utilisateur?")) {
      return;
    }

    try {
      await userApi.deleteUser(userId);
      setUsers(users.filter((u) => u.id !== userId));
    } catch (err) {
      setError(err?.message || "Erreur lors de la suppression");
    }
  }

  const filteredUsers =
    filterRole === "all" ? users : users.filter((u) => u.role === filterRole);

  const getRoleBadge = (role) => {
    const colors = {
      admin: "bg-red-100 text-red-800",
      client: "bg-blue-100 text-blue-800",
      deliveryman: "bg-green-100 text-green-800",
    };
    return colors[role] || "bg-gray-100 text-gray-800";
  };

  const getActivationBadge = (activated) => {
    return activated
      ? "bg-green-100 text-green-700"
      : "bg-yellow-100 text-yellow-700";
  };

  if (loading) return <div className="p-8 text-center">Chargement...</div>;

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Utilisateurs</h1>
        <Link
          to="/admin/users/add"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          + Ajouter utilisateur
        </Link>
      </div>

      {error && <div className="bg-red-100 text-red-700 p-4 rounded mb-4">{error}</div>}

      {/* Filters */}
      <div className="mb-6">
        <label className="mr-4 font-semibold">Filtrer par rôle:</label>
        <select
          value={filterRole}
          onChange={(e) => setFilterRole(e.target.value)}
          className="border rounded px-3 py-2"
        >
          <option value="all">Tous</option>
          <option value="admin">Admin</option>
          <option value="client">Client</option>
          <option value="deliveryman">Livreur</option>
        </select>
      </div>

      {/* Table */}
      <div className="overflow-x-auto border rounded-lg">
        <table className="w-full">
          <thead className="bg-gray-100 border-b">
            <tr>
              <th className="px-6 py-3 text-left">Nom</th>
              <th className="px-6 py-3 text-left">Email</th>
              <th className="px-6 py-3 text-left">Rôle</th>
              <th className="px-6 py-3 text-left">Statut</th>
              <th className="px-6 py-3 text-left">Créé le</th>
              <th className="px-6 py-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user) => (
              <tr key={user.id} className="border-b hover:bg-gray-50">
                <td className="px-6 py-3 font-semibold">{user.name}</td>
                <td className="px-6 py-3">{user.email}</td>
                <td className="px-6 py-3">
                  <span className={`px-3 py-1 rounded text-sm font-semibold ${getRoleBadge(user.role)}`}>
                    {user.role === "deliveryman" ? "Livreur" : user.role}
                  </span>
                </td>
                <td className="px-6 py-3">
                  <span className={`px-3 py-1 rounded text-sm font-semibold ${getActivationBadge(user.activated)}`}>
                    {user.activated ? "Actif" : "En attente"}
                  </span>
                </td>
                <td className="px-6 py-3 text-sm text-gray-600">
                  {new Date(user.createdAt).toLocaleDateString("fr-FR")}
                </td>
                <td className="px-6 py-3 text-center space-x-2">
                  <Link
                    to={`/admin/users/${user.id}/edit`}
                    className="bg-yellow-500 text-white px-3 py-1 rounded text-sm hover:bg-yellow-600 inline-block"
                  >
                    Modifier
                  </Link>
                  <button
                    onClick={() => handleDelete(user.id, user.email)}
                    disabled={user.email === "admin@ecom.local"}
                    className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700 disabled:bg-gray-400 disabled:cursor-not-allowed inline-block"
                  >
                    Supprimer
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredUsers.length === 0 && (
        <div className="text-center text-gray-500 py-8">Aucun utilisateur trouvé</div>
      )}

      {/* Stats */}
      <div className="mt-8 grid grid-cols-3 gap-4">
        <div className="bg-blue-50 p-4 rounded">
          <div className="text-sm text-gray-600">Total</div>
          <div className="text-2xl font-bold">{users.length}</div>
        </div>
        <div className="bg-green-50 p-4 rounded">
          <div className="text-sm text-gray-600">Clients</div>
          <div className="text-2xl font-bold">{users.filter((u) => u.role === "client").length}</div>
        </div>
        <div className="bg-green-50 p-4 rounded">
          <div className="text-sm text-gray-600">Livreurs</div>
          <div className="text-2xl font-bold">{users.filter((u) => u.role === "deliveryman").length}</div>
        </div>
      </div>
    </div>
  );
}
