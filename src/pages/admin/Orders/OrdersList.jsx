export default function OrdersList() {
  const orders = [
    { id: 1, customer: "John Doe", total: 230, status: "Pending" },
    { id: 2, customer: "Sarah Smith", total: 820, status: "Delivered" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Orders</h1>

      <table className="w-full bg-white rounded shadow">
        <thead>
          <tr className="border-b">
            <th className="p-3 text-left">Customer</th>
            <th className="p-3 text-left">Total</th>
            <th className="p-3 text-left">Status</th>
          </tr>
        </thead>

        <tbody>
          {orders.map(o => (
            <tr key={o.id} className="border-b">
              <td className="p-3">{o.customer}</td>
              <td className="p-3">${o.total}</td>
              <td className="p-3">{o.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
