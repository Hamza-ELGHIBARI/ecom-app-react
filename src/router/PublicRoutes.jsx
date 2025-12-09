import { Route, Routes } from "react-router-dom"; // Routes est le conteneur principal pour les routes

import HomePage from "../pages/public/Home/HomePage";
import ProductList from "../pages/public/Products/ProductList";
import ProductDetails from "../pages/public/Products/ProductDetails";

import Login from "../pages/public/auth/Login";
import Register from "../pages/public/auth/Register";
import ResetPassword from "../pages/public/auth/ResetPassword";
import ActivateAccount from "../pages/public/auth/ActivateAccount";

import NotFound from "../pages/public/NotFound";

export default function PublicRoutes() {
  return (
    <Routes>
      {/* Home as index route (mounted at "/" by App) */}
      <Route index element={<HomePage />} />

      {/* Produits (relative paths) */}
      <Route path="products" element={<ProductList />} />
      <Route path="products/:id/details" element={<ProductDetails />} />

      {/* Auth (relative) */}
      <Route path="login" element={<Login />} />
      <Route path="register" element={<Register />} />
      <Route path="reset-password" element={<ResetPassword />} />
      <Route path="activate-account" element={<ActivateAccount />} />

      {/* 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
