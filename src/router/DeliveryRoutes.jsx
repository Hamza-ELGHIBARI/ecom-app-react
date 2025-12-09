import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";

import DeliveryLayout from "../components/layout/DeliveryLayout";
import DeliveryOrders from "../pages/delivery/DeliveryOrders";
import DeliveryMap from "../pages/delivery/DeliveryMap";

export default function DeliveryRoutes() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <ProtectedRoute requiredRole="deliveryman">
            <DeliveryLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<DeliveryOrders />} />
        <Route path="orders" element={<DeliveryOrders />} />
        <Route path="map" element={<DeliveryMap />} />
      </Route>
    </Routes>
  );
}
