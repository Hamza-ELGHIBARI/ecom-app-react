import { Route, Routes } from "react-router-dom"; // Routes au lieu de Route

import AdminLayout from "../components/layout/AdminLayout";

import AdminDashboard from "../pages/admin/Dashboard";
import CategoriesPage from "../pages/admin/Categories/CategoryList";
import ProductsPage from "../pages/admin/Products/ProductList"; // Correction du nom (PorductList => ProductList)
import OrdersPage from "../pages/admin/Orders/OrderList";

export default function AdminRoutes() {
  return (
    <Routes>
      {/* Because App mounts AdminRoutes at "/admin/*", use relative paths here */}
      <Route path="/" element={<AdminLayout />}> {/* corresponds to "/admin/" */}
        <Route index element={<AdminDashboard />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="categories" element={<CategoriesPage />} />
        <Route path="products" element={<ProductsPage />} />
        <Route path="orders" element={<OrdersPage />} />
      </Route>
    </Routes>
  );
}
