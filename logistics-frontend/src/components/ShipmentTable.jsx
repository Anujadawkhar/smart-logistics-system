export default function ShipmentTable() {
  const shipments = [
    { id: "S101", source: "Pune", destination: "Mumbai", status: "In Transit" },
    { id: "S102", source: "Delhi", destination: "Jaipur", status: "Delivered" },
    { id: "S103", source: "Bangalore", destination: "Chennai", status: "Delayed" },
  ];

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-xl font-semibold mb-4">📦 Shipments</h2>

      <table className="w-full text-left">
        <thead>
          <tr className="text-gray-500">
            <th>ID</th>
            <th>Source</th>
            <th>Destination</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {shipments.map((s, i) => (
            <tr key={i} className="border-t">
              <td>{s.id}</td>
              <td>{s.source}</td>
              <td>{s.destination}</td>
              <td>
                <span className="px-2 py-1 rounded bg-blue-100 text-blue-600">
                  {s.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}