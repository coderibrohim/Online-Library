import React from "react";
import { Link } from "react-router-dom";
const Navbar = ( {search,setSearch}) => {
  return (
    <nav className="bg-zinc-950 text-white px-8 py-5 flex items-center justify-between">
      <Link to="/">
        <h1 className="text-2xl font-bold tracking-wide">
          Bookly <span className="text-emerald-500">.</span>
        </h1>
      </Link>
      <div className="flex items-center gap-8 text-sm text-zinc-400">
        <Link to={"/"}>Home</Link>
        <Link to={"/explore"}>Explore</Link>
        <Link to={"/mylibrary"}>My Library</Link>
      </div>
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search books, authors..."
        className="bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-2 text-sm outline-none focus:border-emerald-500"
      />
    </nav>
  );
};

export default Navbar;
