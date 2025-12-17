
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  return (
    <div className="bg-[#0B0F1A] shadow-[0_0_15px_#3b82f860] px-6 py-4 flex justify-between items-center border-b border-blue-500/20">
      <h2 className="text-xl font-bold text-blue-400">Employee Management System</h2>
      <div className="flex items-center gap-4">
        <span className="font-medium text-blue-300">{user?.name}</span>
        <button
          onClick={logout}
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg shadow-[0_0_10px_#ef4444] transition"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
