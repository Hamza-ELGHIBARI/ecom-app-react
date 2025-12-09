import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";

import AdminLayout from "../components/layout/AdminLayout";

import AdminDashboard from "../pages/admin/Dashboard";
import CategoriesList from "../pages/admin/Categories/CategoriesList";
import CategoryAdd from "../pages/admin/Categories/CategoryAdd";
import CategoryEdit from "../pages/admin/Categories/CategoryEdit";
import ProductsList from "../pages/admin/Products/ProductsList";
import OrdersList from "../pages/admin/Orders/OrdersList";
import ProductAdd from "../pages/admin/Products/ProductAdd";
import ProductEdit from "../pages/admin/Products/ProductEdit";
import UsersList from "../pages/admin/Users/UsersList";
import UserAdd from "../pages/admin/Users/UserAdd";
import UserEdit from "../pages/admin/Users/UserEdit";

export default function AdminRoutes() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <ProtectedRoute requiredRole="admin">
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="categories" element={<CategoriesList />} />
        <Route path="categories/add" element={<CategoryAdd />} />
        <Route path="categories/:id/edit" element={<CategoryEdit />} />
        <Route path="products" element={<ProductsList />} />
        <Route path="products/add" element={<ProductAdd />} />
        <Route path="products/:id/edit" element={<ProductEdit />} />
        <Route path="orders" element={<OrdersList />} />
        <Route path="users" element={<UsersList />} />
        <Route path="users/add" element={<UserAdd />} />
        <Route path="users/:id/edit" element={<UserEdit />} />
      </Route>
    </Routes>
  );
}
