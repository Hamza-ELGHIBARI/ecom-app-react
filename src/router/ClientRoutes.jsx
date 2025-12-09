import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";

import ClientLayout from "../components/layout/ClientLayout";
import CartPage from "../pages/client/cart/CartPage";
import CheckoutPage from "../pages/client/cart/CheckoutPage";
import UserOrders from "../pages/client/orders/UserOrders";
import OrderDetails from "../pages/client/orders/OrderDetails";
import ChooseAddressPage from "../pages/client/cart/ChooseAddressPage";

export default function ClientRoutes() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <ProtectedRoute requiredRole="client">
            <ClientLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<CartPage />} />
        <Route path="cart" element={<CartPage />} />
        <Route path="checkout" element={<CheckoutPage />} />
	    <Route path="choose-address" element={<ChooseAddressPage />} />
        <Route path="orders" element={<UserOrders />} />
        <Route path="orders/:id" element={<OrderDetails />} />
      </Route>
    </Routes>
  );
}
