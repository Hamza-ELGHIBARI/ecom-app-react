import PublicLayout from "../../../components/layout/PublicLayout";

export default function HomePage() {
  return (
    <PublicLayout>
      <section className="text-center py-10">
        <h2 className="text-4xl font-bold mb-4">
          Bienvenue sur <span className="text-blue-600">E-Shop</span>
        </h2>

        <p className="text-gray-600 mb-6">
          Découvrez nos produits les plus populaires !
        </p>

        <a
          href="/products"
          className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg shadow hover:bg-blue-700"
        >
          Voir les produits
        </a>
      </section>
    </PublicLayout>
  );
}
