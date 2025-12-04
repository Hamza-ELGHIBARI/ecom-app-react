export default function ProductsPage() {
  const products = [
    { id: 1, name: "iPhone 14", price: 1200, category: "Electronics" },
    { id: 2, name: "T-Shirt Black", price: 20, category: "Clothing" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Products</h1>

      <button className="mb-4 px-4 py-2 bg-black text-white rounded">
        Add Product
      </button>

      <table className="w-full bg-white rounded shadow">
        <thead>
          <tr className="border-b">
            <th className="p-3 text-left">Name</th>
            <th className="p-3 text-left">Price</th>
            <th className="p-3 text-left">Category</th>
            <th className="p-3 text-left">Actions</th>
          </tr>
        </thead>

        <tbody>
          {products.map(p => (
            <tr key={p.id} className="border-b">
              <td className="p-3">{p.name}</td>
              <td className="p-3">${p.price}</td>
              <td className="p-3">{p.category}</td>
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
