import { Outlet, NavLink } from "react-router-dom";

export default function AdminLayout() {
  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md p-5">
        <h2 className="text-xl font-bold mb-8">Admin Panel</h2>

        <nav className="space-y-3">
          <NavLink
            to="/admin/dashboard"
            className={({ isActive }) =>
              `block p-2 rounded ${isActive ? "bg-gray-200 font-semibold" : ""}`
            }
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/admin/categories"
            className={({ isActive }) =>
              `block p-2 rounded ${isActive ? "bg-gray-200 font-semibold" : ""}`
            }
          >
            Categories
          </NavLink>

          <NavLink
            to="/admin/products"
            className={({ isActive }) =>
              `block p-2 rounded ${isActive ? "bg-gray-200 font-semibold" : ""}`
            }
          >
            Products
          </NavLink>

          <NavLink
            to="/admin/orders"
            className={({ isActive }) =>
              `block p-2 rounded ${isActive ? "bg-gray-200 font-semibold" : ""}`
            }
          >
            Orders
          </NavLink>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <Outlet />
      </main>
    </div>
  );
}
