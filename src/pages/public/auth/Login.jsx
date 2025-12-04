import PublicLayout from "../../../components/layout/PublicLayout";

export default function Login() {
  return (
    <PublicLayout>
      <div className="max-w-md mx-auto border rounded-lg shadow p-6">
        <h2 className="text-2xl font-bold mb-4 text-center">Connexion</h2>

        <form className="flex flex-col gap-4">
          <input
            type="email"
            placeholder="Email"
            className="border px-4 py-2 rounded"
          />
          <input
            type="password"
            placeholder="Mot de passe"
            className="border px-4 py-2 rounded"
          />

          <button className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
            Se connecter
          </button>
        </form>

        <div className="text-center mt-4">
          <a href="/register" className="text-blue-600 hover:underline">
            Créer un compte
          </a>
        </div>
      </div>
    </PublicLayout>
  );
}
