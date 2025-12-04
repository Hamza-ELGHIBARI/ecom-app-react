
import { Routes, Route } from "react-router-dom";

import DeliveryOrders from "../pages/delivery/DeliveryOrders";
import DeliveryMap from "../pages/delivery/DeliveryMap";
import DeliveryLayout from "../components/layout/DeliveryLayout";

export default function DeliveryRoutes() {
    return (
        <Routes>
            {/* Mounted at /delivery/* in App.js — routes are relative */}

            <Route path="/" element={<DeliveryLayout />}>
                <Route index element={<DeliveryOrders />} />
                <Route path="orders" element={<DeliveryOrders />} />
                <Route path="map" element={<DeliveryMap />} />
            </Route>
        </Routes>
    );
}

