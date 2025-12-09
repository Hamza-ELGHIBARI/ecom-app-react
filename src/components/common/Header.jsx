import { Link, useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";

export default function Header() {
  const { user, role, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate("/");
  }

  function roleDashboard() {
    if (role === "admin") return "/admin/";
    if (role === "deliveryman" || role === "delivery") return "/delivery/";
    return "/client/";
  }

  return (
    <header className="w-full bg-white shadow">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-600">E-Shop</h1>

        <nav>
          <ul className="flex items-center gap-6">
            <li>
              <Link to="/" className="text-gray-700 hover:text-blue-600">Accueil</Link>
            </li>
            <li>
              <Link to="/products" className="text-gray-700 hover:text-blue-600">Produits</Link>
            </li>

            {!isAuthenticated ? (
              <li>
                <Link to="/login" className="text-gray-700 hover:text-blue-600">Login</Link>
              </li>
            ) : (
              <>
                <li>
                  <button
                    onClick={() => navigate(roleDashboard())}
                    className="text-gray-700 hover:text-blue-600"
                  >
                    {user?.name || user?.email}
                    <span className="ml-2 text-sm text-gray-500">({role})</span>
                  </button>
                </li>
                <li>
                  <button
                    onClick={handleLogout}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                  >
                    Logout
                  </button>
                </li>
              </>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
}
