export default function Navbar() {
  return (
    <div className="bg-white shadow px-6 py-4 flex justify-between items-center">
      <h1 className="text-xl font-semibold">Dashboard</h1>

      <input
        className="border rounded-lg px-4 py-2 w-1/3"
        placeholder="Search..."
      />
    </div>
  );
}