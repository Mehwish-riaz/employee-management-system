
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import AdminLayout from "../layouts/AdminLayout";

export default function Profile() {
  const { id } = useParams(); 
  const { employees } = useAuth();
  const navigate = useNavigate();

  const employee = employees.find((emp) => emp.id === parseInt(id));

  if (!employee) {
    return (
      <AdminLayout>
        <div className="p-8 text-white">
          <h2 className="text-3xl text-red-400 font-bold mb-4">Employee Not Found</h2>
          <button
            onClick={() => navigate("/employees")}
            className="px-4 py-2 bg-blue-600 rounded hover:bg-blue-700"
          >
            Go Back
          </button>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="p-8 bg-[#0B0F1A] min-h-screen text-white">
        <h2 className="text-4xl font-bold mb-6 text-blue-400 animate-pulse">
          👤 Employee Profile
        </h2>

        <div className="bg-[#1A1F2B]/80 p-6 rounded-2xl border border-blue-500/30 shadow-[0_0_25px_#3b82f860] max-w-xl">
          <div className="mb-4">
            <span className="text-gray-400 font-semibold">Full Name: </span>
            <span className="text-white font-medium">{employee.name}</span>
          </div>
          <div className="mb-4">
            <span className="text-gray-400 font-semibold">Email: </span>
            <span className="text-white font-medium">{employee.email}</span>
          </div>
          <div className="mb-4">
            <span className="text-gray-400 font-semibold">Job Type: </span>
            <span className="text-blue-300 font-semibold">{employee.role}</span>
          </div>
          

          <button
            onClick={() => navigate("/employees")}
            className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded font-semibold"
          >
            🔙 Back to Employees
          </button>
        </div>
      </div>
    </AdminLayout>
  );
}
