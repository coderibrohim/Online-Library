import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Search, BookOpen } from "lucide-react";

const Navbar = ({ search, setSearch }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Explore", path: "/explore" },
    { name: "My Library", path: "/mylibrary" },
  ];

  const linkStyle = ({ isActive }) =>
    `transition duration-200 hover:text-emerald-400 ${
      isActive ? "text-emerald-400 font-semibold" : "text-zinc-400"
    }`;

  return (
    <nav className="sticky top-0 z-50 border-b border-zinc-800 bg-zinc-950/95 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Main Navbar */}
        <div className="flex h-20 items-center justify-between gap-6">
          {/* Logo */}
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="flex shrink-0 items-center gap-2"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
              <BookOpen size={23} />
            </div>

            <h1 className="text-2xl font-bold tracking-wide text-white">
              Bookly<span className="text-emerald-500">.</span>
            </h1>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden items-center gap-8 text-sm md:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/"}
                className={linkStyle}
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          {/* Desktop Search */}
          <div className="hidden w-full max-w-xs items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-900 px-4 transition focus-within:border-emerald-500 md:flex">
            <Search size={18} className="shrink-0 text-zinc-500" />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search books, authors..."
              className="w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-zinc-500"
            />
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-800 text-zinc-300 transition hover:border-emerald-500 hover:text-emerald-400 md:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="border-t border-zinc-800 py-5 md:hidden">
            {/* Mobile Links */}
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === "/"}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-3 text-sm font-medium transition ${
                      isActive
                        ? "bg-emerald-500/10 text-emerald-400"
                        : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </div>

            {/* Mobile Search */}
            <div className="mt-5 flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-900 px-4 focus-within:border-emerald-500">
              <Search size={18} className="shrink-0 text-zinc-500" />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search books, authors..."
                className="w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-zinc-500"
              />
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
