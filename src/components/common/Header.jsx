export default function Header() {
  return (
    <header className="w-full bg-white shadow">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-600">E-Shop</h1>

        <nav>
          <ul className="flex items-center gap-6">
            <li><a href="/" className="text-gray-700 hover:text-blue-600">Accueil</a></li>
            <li><a href="/products" className="text-gray-700 hover:text-blue-600">Produits</a></li>
            <li><a href="/login" className="text-gray-700 hover:text-blue-600">Login</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
