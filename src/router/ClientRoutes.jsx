import { Routes, Route } from "react-router-dom";

import ClientLayout from "../components/layout/ClientLayout";

import CartPage from "../pages/client/cart/CartPage";
import CheckoutPage from "../pages/client/cart/CheckoutPage";
import UserOrders from "../pages/client/orders/UserOrders";
import OrderDetails from "../pages/client/orders/OrderDetails";

export default function ClientRoutes() {
	return (
		<Routes>
			{/* Mounted at /client/* in App.js */}
			<Route path="/" element={<ClientLayout />}>
				<Route index element={<CartPage />} />
				<Route path="cart" element={<CartPage />} />
				<Route path="checkout" element={<CheckoutPage />} />
				<Route path="orders" element={<UserOrders />} />
				<Route path="orders/:id" element={<OrderDetails />} />
			</Route>
		</Routes>
	);
}

