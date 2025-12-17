// src/pages/AdminDashboard.jsx
import AdminLayout from "../layouts/AdminLayout";
import StatCard from "../components/StatCard";
import { useAuth } from "../context/AuthContext";
import { FaUsers, FaCalendarAlt, FaClock } from "react-icons/fa";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function AdminDashboard() {
  const { employees = [], shifts = [] } = useAuth();

  const chartData = employees.map(emp => {
    const empShifts = shifts.filter(s => s.employeeId === emp.id);
    return { name: emp.name, hours: empShifts.length * 8 };
  });

  return (
    <AdminLayout>
      <h2 className="text-3xl font-bold mb-6 text-blue-400 animate-pulse">Admin Dashboard</h2>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard
          title="Total Employees"
          value={employees.length}
          icon={<FaUsers size={28} className="text-blue-400"/>}
        />
        <StatCard
          title="Open Shifts"
          value={shifts.filter(s => !s.employeeId).length}
          icon={<FaCalendarAlt size={28} className="text-blue-400"/>}
        />
        <StatCard
          title="Total Hours"
          value={shifts.length * 8}
          icon={<FaClock size={28} className="text-blue-400"/>}
        />
      </div>

      
      <div className="bg-[#0B0F1A] shadow-[0_0_25px_#3b82f680] rounded-xl p-6 border border-blue-500/20">
        <h3 className="text-xl font-semibold mb-4 text-blue-400">Hours Worked per Employee</h3>
        {chartData.length === 0 ? (
          <p className="text-gray-400">No data available.</p>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid stroke="#1B1F2A" strokeDasharray="3 3" />
              <XAxis dataKey="name" stroke="#3b82f6" />
              <YAxis stroke="#3b82f6" />
              <Tooltip contentStyle={{ backgroundColor: "#1B1F2A", borderColor: "#3b82f6", color: "#fff" }} />
              <Bar dataKey="hours" fill="#3b82f6" radius={[5,5,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </AdminLayout>
  );
}
