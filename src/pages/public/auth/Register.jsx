import PublicLayout from "../../../components/layout/PublicLayout";
import { useState } from "react";
import authApi from "../../../api/authApi";
import { Link } from "react-router-dom";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    if (password !== confirm) return setError("Les mots de passe ne correspondent pas.");
    setLoading(true);
    try {
      const res = await authApi.register({ name, email, password });
      setSuccess(res.message + " Utilisez le token d'activation mock ci-dessous pour activer le compte.");
      // show token for dev
      setSuccess((s) => s + " Token: " + res.activationToken);
    } catch (err) {
      setError(err?.message || "Erreur lors de l'inscription");
    } finally {
      setLoading(false);
    }
  }

  return (
    <PublicLayout>
      <div className="max-w-md mx-auto border rounded-lg shadow p-6">
        <h2 className="text-2xl font-bold mb-4 text-center">Créer un compte</h2>

        {error && <div className="text-red-600 mb-3">{error}</div>}
        {success && <div className="text-green-600 mb-3 break-words">{success}</div>}

        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Nom complet"
            className="border px-4 py-2 rounded"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="email"
            placeholder="Email"
            className="border px-4 py-2 rounded"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Mot de passe"
            className="border px-4 py-2 rounded"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <input
            type="password"
            placeholder="Confirmer mot de passe"
            className="border px-4 py-2 rounded"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
          />

          <button disabled={loading} className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
            {loading ? "Envoi..." : "S’inscrire"}
          </button>
        </form>

        <div className="text-center mt-4">
          <Link to="/login" className="text-blue-600 hover:underline">
            Déjà un compte ? Se connecter
          </Link>
        </div>
      </div>
    </PublicLayout>
  );
}
