import { useState } from "react";
import Navbar from "../components/Navbar";
import { Outlet } from "react-router-dom";

const MainLayout = () => {
  const [search, setSearch] = useState("");

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <Navbar search={search} setSearch={setSearch} />

      <main className="max-w-7xl mx-auto px-8 py-6">
        <Outlet context={{ search }} />
      </main>
    </div>
  );
};

export default MainLayout;
