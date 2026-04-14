import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import StatsCard from "../components/StatsCard";
import ShipmentTable from "../components/ShipmentTable";
import RouteForm from "../components/RouteForm";
import MapView from "../components/MapView";

export default function Dashboard() {
  const [path, setPath] = useState([]);

  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">

        {/* Navbar */}
        <Navbar />

        {/* Content */}
        <div className="p-6">

          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatsCard title="Total Deliveries" value="1200" />
            <StatsCard title="Active Shipments" value="320" />
            <StatsCard title="Delayed Orders" value="15" />
            <StatsCard title="Completed Routes" value="980" />
          </div>

          {/* Map + Form */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
            <MapView path={path} />
            <RouteForm setPath={setPath} />
          </div>

          {/* Table */}
          <div className="mt-6">
            <ShipmentTable />
          </div>

        </div>

      </div>
    </div>
  );
}