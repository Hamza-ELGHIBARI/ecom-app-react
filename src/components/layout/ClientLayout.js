import Header from "../common/Header";
import Footer from "../common/Footer";
import { Outlet } from "react-router-dom";
import CartButton from "../common/CartButton";

export default function ClientLayout() {
	return (
		<div className="min-h-screen flex flex-col">
			<Header />

			<main className="flex-1 container mx-auto px-4 py-6">
				<Outlet />
			</main>
			<CartButton />

			<Footer />
		</div>
	);
}

