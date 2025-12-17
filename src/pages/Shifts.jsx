
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import AdminLayout from "../layouts/AdminLayout";

export default function Shifts() {
  const { employees, shifts, setShifts } = useAuth(); 
  const [form, setForm] = useState({
    employee: "",
    role: "Full-Time",
    date: "",
    start: "",
    end: "",
    location: ""
  });
  const [error, setError] = useState("");

 
  const formatTime = (time) => {
    if (!time) return "";
    const [hour, minute] = time.split(":");
    let h = parseInt(hour);
    const ampm = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12;
    return `${h}:${minute} ${ampm}`;
  };

  const createShift = () => {
    if (!form.employee || !form.date || !form.start || !form.end || !form.location) {
      setError("⚠ Please fill all the fields!");
      return;
    }
    setError("");

   
    const empObj = employees.find(emp => emp.name === form.employee);

    setShifts([
      ...shifts, 
      { 
        ...form, 
        id: Date.now(),
        employeeId: empObj?.id || null   
      }
    ]);

    setForm({
      employee: "",
      role: "Full-Time",
      date: "",
      start: "",
      end: "",
      location: ""
    });
  };

  return (
    <AdminLayout>
      <div className="p-8 bg-[#0B0F1A] min-h-screen text-white">
        <h1 className="text-3xl font-bold text-blue-400 mb-6 animate-pulse">
          Manage Shifts
        </h1>

        {error && (
          <div className="bg-red-500/80 text-white p-3 rounded mb-4 shadow-md animate-pulse">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-[#0B0F1A]/80 p-6 rounded-xl border border-blue-500/30 mb-10 shadow-[0_0_20px_#3b82f860]">
          
          
          <div className="flex flex-col">
            <label className="mb-1 text-blue-300 font-semibold">Employee</label>
            <select
              className="p-3 bg-[#1A1F2B] border border-blue-500/50 rounded text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
              value={form.employee}
              onChange={(e) => setForm({ ...form, employee: e.target.value })}
            >
              <option value="">Select Employee</option>
              {employees.map((emp) => (
                <option key={emp.id} value={emp.name}>
                  {emp.name}
                </option>
              ))}
            </select>
          </div>

         
          <div className="flex flex-col">
            <label className="mb-1 text-blue-300 font-semibold">Role</label>
            <select
              className="p-3 bg-[#1A1F2B] border border-blue-500/50 rounded text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
            >
              <option>Full-Time</option>
              <option>Part-Time</option>
              <option>Contractor</option>
            </select>
          </div>

         
          <div className="flex flex-col">
            <label className="mb-1 text-blue-300 font-semibold">Shift Date</label>
            <input
              type="date"
              style={{ colorScheme: "dark" }}
              className="p-3 bg-[#1A1F2B] border border-blue-500/50 rounded text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
            />
          </div>

         
          <div className="flex flex-col">
            <label className="mb-1 text-blue-300 font-semibold">Start Time</label>
            <input
              type="time"
              style={{ colorScheme: "dark" }}
              className="p-3 bg-[#1A1F2B] border border-blue-500/50 rounded text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
              value={form.start}
              onChange={(e) => setForm({ ...form, start: e.target.value })}
            />
          </div>

          
          <div className="flex flex-col">
            <label className="mb-1 text-blue-300 font-semibold">End Time</label>
            <input
              type="time"
              style={{ colorScheme: "dark" }}
              className="p-3 bg-[#1A1F2B] border border-blue-500/50 rounded text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
              value={form.end}
              onChange={(e) => setForm({ ...form, end: e.target.value })}
            />
          </div>

         
          <div className="flex flex-col">
            <label className="mb-1 text-blue-300 font-semibold">Location</label>
            <input
              placeholder="Location"
              className="p-3 bg-[#1A1F2B] border border-blue-500/50 rounded text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
            />
          </div>

          <div className="col-span-1 md:col-span-3">
            <button
              onClick={createShift}
              className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded font-semibold shadow-[0_0_15px_#3b82f6] transition"
            >
              Create Shift
            </button>
          </div>
        </div>

        
        <div className="bg-[#0B0F1A]/80 rounded-xl border border-blue-500/30 overflow-hidden shadow-[0_0_20px_#3b82f860]">
          <table className="w-full text-left">
            <thead className="bg-blue-600/20 text-blue-300">
              <tr>
                <th className="p-4">Employee</th>
                <th className="p-4">Role</th>
                <th className="p-4">Date</th>
                <th className="p-4">Start Time</th>
                <th className="p-4">End Time</th>
                <th className="p-4">Location</th>
              </tr>
            </thead>
            <tbody>
              {shifts.map((s) => (
                <tr key={s.id} className="border-t border-blue-900/40 hover:bg-blue-600/10 transition">
                  <td className="p-4">{s.employee}</td>
                  <td className="p-4 text-blue-300">{s.role}</td>
                  <td className="p-4">{s.date}</td>
                  <td className="p-4">{formatTime(s.start)}</td>
                  <td className="p-4">{formatTime(s.end)}</td>
                  <td className="p-4">{s.location}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}
