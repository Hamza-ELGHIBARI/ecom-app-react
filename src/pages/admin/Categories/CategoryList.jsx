export default function CategoriesPage() {
  const fakeCategories = [
    { id: 1, name: "Electronics", products: 32 },
    { id: 2, name: "Clothing", products: 12 },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Categories</h1>

      <button className="mb-4 px-4 py-2 bg-black text-white rounded">
        Add Category
      </button>

      <table className="w-full bg-white rounded shadow">
        <thead>
          <tr className="border-b">
            <th className="p-3 text-left">Name</th>
            <th className="p-3 text-left">Products</th>
            <th className="p-3 text-left">Actions</th>
          </tr>
        </thead>

        <tbody>
          {fakeCategories.map(cat => (
            <tr key={cat.id} className="border-b">
              <td className="p-3">{cat.name}</td>
              <td className="p-3">{cat.products}</td>
              <td className="p-3 space-x-4">
                <button className="text-blue-500">Edit</button>
                <button className="text-red-500">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
}
