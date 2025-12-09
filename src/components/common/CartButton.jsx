import { Link } from "react-router-dom";
import { useCart } from "../../hooks/useCart";
import { ImCart } from "react-icons/im";

export default function CartButton() {
  const { items, total } = useCart();
  const totalQty = items.reduce((sum, i) => sum + i.qty, 0);

  return (
    <Link
      to="/client/cart"
      className="fixed bottom-4 right-4 bg-blue-600 text-white px-4 py-3 rounded-full shadow-lg flex items-center gap-2 hover:bg-blue-700 z-50"
    >
      <ImCart />
      <span>{totalQty} | {total.toFixed(2)} DH</span>
    </Link>
  );
}
