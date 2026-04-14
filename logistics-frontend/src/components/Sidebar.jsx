export default function Sidebar() {
  return (
    <div className="w-64 min-h-screen bg-gray-900 text-white p-6 flex flex-col">
      <h2 className="text-2xl font-bold mb-8">🚚 Logistics</h2>

      <ul className="space-y-4 text-lg">
        <li className="hover:bg-gray-700 p-2 rounded cursor-pointer">Dashboard</li>
        <li className="hover:bg-gray-700 p-2 rounded cursor-pointer">Shipments</li>
        <li className="hover:bg-gray-700 p-2 rounded cursor-pointer">Routes</li>
        <li className="hover:bg-gray-700 p-2 rounded cursor-pointer">Analytics</li>
      </ul>
    </div>
  );
}