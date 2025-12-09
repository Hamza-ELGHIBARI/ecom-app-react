import Header from "../common/Header";
import Footer from "../common/Footer";
import CartButton from "../common/CartButton";
import { useCart } from "../../hooks/useCart";

export default function PublicLayout({ children }) {
 const {items}=useCart()
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 container mx-auto px-4 py-6">
        {children}
      </main>
      {items.length>0&& <CartButton /> }
      <Footer />
    </div>
  );
}
