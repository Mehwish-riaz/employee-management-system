
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { FaEye, FaEyeSlash } from "react-icons/fa";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("employee");
  const [showPassword, setShowPassword] = useState(false); 
  const [error, setError] = useState(""); 

  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

   
    if (!name || !email || !password || !role) {
      setError("⚠ Please fill all the fields!");
      return;
    }

    setError(""); 
    signup(name, email, password, role);
    navigate(role === "admin" ? "/admin" : "/employee-dashboard");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-black">
      <form
        className="bg-[#0B0F1A] p-10 rounded-3xl shadow-[0_0_50px_#3b82f680] w-full max-w-sm border border-blue-500/30"
        onSubmit={handleSubmit}
      >
        <h2 className="text-3xl font-bold mb-4 text-blue-400 text-center animate-pulse">Signup</h2>

        
        {error && (
          <div className="bg-red-500/80 text-white p-3 rounded mb-4 text-center shadow-md animate-pulse">
            {error}
          </div>
        )}

        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-3 mb-4 rounded-xl bg-[#1B1F2A] text-white placeholder-gray-400 border border-blue-500 focus:border-blue-400 focus:ring-2 focus:ring-blue-400 focus:outline-none transition-all duration-300"
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-3 mb-4 rounded-xl bg-[#1B1F2A] text-white placeholder-gray-400 border border-blue-500 focus:border-blue-400 focus:ring-2 focus:ring-blue-400 focus:outline-none transition-all duration-300"
        />

        <div className="relative mb-4">
          <input
            type={showPassword ? "text" : "password"} 
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 rounded-xl bg-[#1B1F2A] text-white placeholder-gray-400 border border-blue-500 focus:border-blue-400 focus:ring-2 focus:ring-blue-400 focus:outline-none transition-all duration-300"
          />
          <span
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-3 text-gray-400 cursor-pointer"
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </span>
        </div>

        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="w-full p-3 mb-4 rounded-xl bg-[#1B1F2A] text-white border border-blue-500 focus:border-blue-400 focus:ring-2 focus:ring-blue-400 outline-none transition-all duration-300"
        >
          <option value="admin">Admin</option>
          <option value="employee">Employee</option>
        </select>

        <button
          className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-xl font-semibold transition-all shadow-[0_0_25px_#3b82f680] hover:shadow-[0_0_35px_#3b82f6] hover:scale-105"
          type="submit"
        >
          Signup
        </button>

        <p className="text-gray-400 mt-6 text-center">
          Already have an account?{" "}
          <Link to="/" className="text-blue-400 hover:underline hover:text-blue-300 transition">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}
