import { useState } from "react";
import axios from "axios";

export default function RouteForm({ setPath }) {
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");

  const findRoute = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/shortest-path", {
        source,
        destination,
      });

      setPath(res.data.path); // 🔥 send path to Map
    } catch (err) {
      alert("Error fetching route");
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-xl font-semibold mb-4">🧭 Route Optimization</h2>

      <input
        className="border p-2 w-full mb-3 rounded"
        placeholder="Enter Source (e.g., Pune)"
        onChange={(e) => setSource(e.target.value)}
      />

      <input
        className="border p-2 w-full mb-3 rounded"
        placeholder="Enter Destination (e.g., Delhi)"
        onChange={(e) => setDestination(e.target.value)}
      />

      <button
        onClick={findRoute}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Find Shortest Path
      </button>
    </div>
  );
}