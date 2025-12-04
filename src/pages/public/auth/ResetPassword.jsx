import PublicLayout from "../../../components/layout/PublicLayout";
import { useState } from "react";
import authApi from "../../../api/authApi";

export default function ResetPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setMessage(null);
    setLoading(true);
    try {
      const res = await authApi.resetPassword(email);
      setMessage(res.message + " Token mock: " + res.resetToken);
    } catch (err) {
      setError(err?.message || "Erreur lors de la demande de réinitialisation");
    } finally {
      setLoading(false);
    }
  }

  return (
    <PublicLayout>
      <div className="max-w-md mx-auto border rounded-lg shadow p-6">
        <h2 className="text-2xl font-bold mb-4 text-center">Réinitialiser le mot de passe</h2>

        <p className="text-gray-600 text-center mb-4">Entrez votre email pour recevoir un lien de réinitialisation.</p>

        {error && <div className="text-red-600 mb-3">{error}</div>}
        {message && <div className="text-green-600 mb-3 break-words">{message}</div>}

        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            className="border px-4 py-2 rounded"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <button disabled={loading} className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
            {loading ? "Envoi..." : "Envoyer le lien"}
          </button>
        </form>

        <div className="text-center mt-4">
          <a href="/login" className="text-blue-600 hover:underline">Retour à la connexion</a>
        </div>
      </div>
    </PublicLayout>
  );
}
