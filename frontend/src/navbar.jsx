import { useNavigate, NavLink } from "react-router-dom";
import { FaSignOutAlt, FaUserCircle, FaBars, FaTimes } from "react-icons/fa";
import { MdDashboard } from "react-icons/md";
import { useState } from "react";

export default function Navbar() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const user = localStorage.getItem("user") || "Guest";

  const handleLogout = () => {
    if (!window.confirm("Are you sure you want to logout?")) return;
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  const navLinkClass = ({ isActive }) =>
    `flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
      isActive
        ? "bg-indigo-500/20 border border-indigo-500/30 text-indigo-300"
        : "text-white/60 hover:text-white hover:bg-white/8 border border-transparent"
    }`;

  return (
    <nav
      className="border-b border-white/8 backdrop-blur-2xl sticky top-0 z-40"
      style={{ background: "rgba(15,15,20,0.85)" }}
    >
      <div className="h-px bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent" />

      {/* FULL WIDTH ALIGNMENT FIX */}
      <div className="w-full px-6 py-3 flex items-center justify-between">

        {/* Logo — extreme left */}
        <span
          onClick={() => navigate("/dashboard")}
          className="text-base font-semibold text-white tracking-tight cursor-pointer hover:text-indigo-300 transition-colors duration-200 shrink-0"
        >
          My<span className="text-indigo-400">App</span>
        </span>

        {/* Desktop buttons — extreme right */}
        <div className="hidden md:flex items-center gap-1.5 bg-white/4 border border-white/8 rounded-xl px-2 py-1.5">
          <NavLink to="/dashboard" className={navLinkClass}>
            <MdDashboard className="text-base" /> Dashboard
          </NavLink>

          <div className="w-px h-4 bg-white/10" />

          <div className="flex items-center gap-2 px-3 py-1.5 text-sm text-white/45">
            <FaUserCircle className="text-white/25 text-base" />
            <span>{user}</span>
          </div>

          <div className="w-px h-4 bg-white/10" />

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-medium hover:bg-red-500/20 active:scale-95 transition-all duration-200"
          >
            <FaSignOutAlt /> Logout
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen(o => !o)}
          className="md:hidden p-2 rounded-lg text-white/50 hover:text-white hover:bg-white/8 transition-all duration-200"
        >
          {menuOpen ? <FaTimes size={18} /> : <FaBars size={18} />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden px-6 pb-4 flex flex-col gap-2 border-t border-white/6">
          <NavLink
            to="/dashboard"
            onClick={() => setMenuOpen(false)}
            className={navLinkClass}
          >
            <MdDashboard className="text-base" /> Dashboard
          </NavLink>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-sm text-white/50">
            <FaUserCircle className="text-white/30 text-base" />
            <span>{user}</span>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-medium hover:bg-red-500/20 active:scale-95 transition-all duration-200"
          >
            <FaSignOutAlt /> Logout
          </button>
        </div>
      )}
    </nav>
  );
}