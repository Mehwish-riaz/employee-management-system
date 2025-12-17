
import { useState } from "react";
import { useNavigate } from "react-router-dom"; 
import AdminLayout from "../layouts/AdminLayout";
import { useAuth } from "../context/AuthContext";

export default function Employees() {
  const { employees = [], setEmployees } = useAuth();
  const navigate = useNavigate(); 

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Full-Time");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null); 
  const addEmployee = (e) => {
    e.preventDefault();
    if (!name || !email || !password) {
      setError("⚠ Please fill all the fields!");
      return;
    }
    setError("");

    if (editingId) {
      
      setEmployees((prev) =>
        prev.map((emp) =>
          emp.id === editingId ? { ...emp, name, email, role, password } : emp
        )
      );
      setEditingId(null);
    } else {
      
      setEmployees((prev) => [
        ...prev,
        { id: Date.now(), name, email, role, password },
      ]);
    }

    setName("");
    setEmail("");
    setRole("Full-Time");
    setPassword("");
  };

  const removeEmployee = (id) => {
    setEmployees((prev) => prev.filter((emp) => emp.id !== id));
  };

  const editEmployee = (emp) => {
    setName(emp.name);
    setEmail(emp.email);
    setRole(emp.role);
    setPassword(emp.password);
    setEditingId(emp.id);
  };

  const viewEmployee = (id) => {
    navigate(`/profile/${id}`); 
  };

  return (
    <AdminLayout>
      <h2 className="text-4xl font-bold mb-8 text-blue-400 animate-pulse">
        👥 Employee Management
      </h2>

     
      {error && (
        <div className="bg-red-500/80 text-white p-3 rounded mb-4 shadow-md animate-pulse">
          {error}
        </div>
      )}

     
      <form
        onSubmit={addEmployee}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-10
        bg-[#0B0F1A]/90 border border-blue-500/30 p-6 rounded-2xl
        shadow-[0_0_35px_#3b82f860]"
      >
        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="p-3 rounded bg-[#1B1F2A] border border-blue-500/30 focus:ring-2 focus:ring-blue-400 text-white placeholder-gray-400"
        />
        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="p-3 rounded bg-[#1B1F2A] border border-blue-500/30 focus:ring-2 focus:ring-blue-400 text-white placeholder-gray-400"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="p-3 rounded bg-[#1B1F2A] border border-blue-500/30 focus:ring-2 focus:ring-blue-400 text-white placeholder-gray-400"
        />
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="p-3 rounded bg-[#1B1F2A] border border-blue-500/30 focus:ring-2 focus:ring-blue-400 text-white"
        >
          <option value="Full-Time">Full-Time</option>
          <option value="Part-Time">Part-Time</option>
          <option value="Contractor">Contractor</option>
        </select>
        <button
          type="submit"
          className="lg:col-span-4 bg-blue-600 hover:bg-blue-700
          text-white py-3 rounded-xl font-semibold
          shadow-[0_0_25px_#3b82f8]"
        >
          {editingId ? " Update Employee" : "➕ Add Employee"}
        </button>
      </form>

     
      <div className="overflow-x-auto bg-[#0B0F1A] border border-blue-500/30 rounded-2xl shadow-[0_0_25px_#3b82f860]">
        <table className="min-w-full text-left text-white">
          <thead className="bg-blue-600/20 text-blue-300">
            <tr>
              <th className="p-4 text-left">Name</th>
              <th className="p-4 text-left"> Email</th>
              <th className="p-4 text-left"> Job Type</th>
              <th className="p-4 text-left"> Action</th>
            </tr>
          </thead>

          <tbody>
            {employees.length === 0 ? (
              <tr>
                <td colSpan="4" className="p-6 text-center text-gray-400">
                  No employees added yet
                </td>
              </tr>
            ) : (
              employees.map((emp) => (
                <tr
                  key={emp.id}
                  className="border-t border-blue-500/10 hover:bg-blue-600/10 transition"
                >
                  <td className="p-4 font-medium">{emp.name}</td>
                  <td className="p-4 text-gray-300">{emp.email}</td>
                  <td className="p-4 font-semibold text-blue-300">{emp.role}</td>
                  <td className="p-4 flex gap-2">
                    <button
                      onClick={() => editEmployee(emp)}
                      className="px-4 py-2 bg-yellow-500/20 text-yellow-400 rounded-lg hover:bg-yellow-500/40"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => viewEmployee(emp.id)}
                      className="px-4 py-2 bg-green-500/20 text-green-400 rounded-lg hover:bg-green-500/40"
                    >
                      View
                    </button>
                    <button
                      onClick={() => removeEmployee(emp.id)}
                      className="px-4 py-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/40"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}
