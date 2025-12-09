import PublicLayout from "../../../components/layout/PublicLayout";
import { useEffect, useState, useRef } from "react";
import { useSearchParams, Link } from "react-router-dom";
import authApi from "../../../api/authApi";

export default function ActivateAccount() {
  const [search] = useSearchParams();
  const token = search.get("token");
  const [status, setStatus] = useState("pending");
  const [message, setMessage] = useState("");
  const hasRun = useRef(false);

  useEffect(() => {
    async function run() {
      if (!token) {
        setStatus("error");
        setMessage("Token manquant.");
        return;
      }
      try {
        const res = await authApi.activateAccount(token);
        setStatus("success");
        setMessage(res.message);
        await new Promise((r) => setTimeout(r, 6000));
      } catch (err) {
        setStatus("error");
        setMessage(err?.message || "Erreur activation");
      }
    }

    if (!hasRun.current) {
      hasRun.current = true;
      run();
    }
  }, [token]);

  return (
    <PublicLayout>
      <div className="max-w-lg mx-auto text-center border rounded-lg shadow p-8">
        {status === "pending" && <h2 className="text-2xl font-bold mb-4">Activation du compte...</h2>}
        {status === "success" && (
          <>
            <h2 className="text-3xl font-bold text-green-600 mb-4">{message}</h2>
            <Link to="/login" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">Connexion</Link>
          </>
        )}

        {status === "error" && (
          <>
            <h2 className="text-2xl font-bold text-red-600 mb-4">Erreur</h2>
            <p className="text-gray-700 mb-6">{message}</p>
            <Link to="/register" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">S’inscrire</Link>
          </>
        )}
      </div>
    </PublicLayout>
  );
}
