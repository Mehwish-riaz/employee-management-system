
import { NavLink } from "react-router-dom";

export default function Sidebar() {
  const linkClass =
    "flex items-center gap-3 px-5 py-3 rounded-lg text-white hover:bg-blue-600/20 transition";

  const activeClass =
    "bg-blue-600/30 border-l-4 border-blue-500 text-blue-300";

  return (
    <aside className="w-64 min-h-screen bg-[#0B0F1A] border-r border-blue-500/30 shadow-[0_0_20px_#3b82f860]">
      <h1 className="text-2xl font-bold text-blue-400 px-6 py-6 animate-pulse">
        EMS Panel
      </h1>

      <nav className="flex flex-col gap-2 px-3">
        <NavLink to="/admin" className={({ isActive }) => `${linkClass} ${isActive && activeClass}`}>
          Dashboard
        </NavLink>

        <NavLink to="/employees" className={({ isActive }) => `${linkClass} ${isActive && activeClass}`}>
          Employees
        </NavLink>

        <NavLink to="/shifts" className={({ isActive }) => `${linkClass} ${isActive && activeClass}`}>
          Shifts
        </NavLink>

        
      </nav>
    </aside>
  );
}
