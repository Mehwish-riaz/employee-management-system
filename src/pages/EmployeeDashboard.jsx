import EmployeeLayout from "../layouts/EmployeeLayout";
import { useAuth } from "../context/AuthContext";
import ShiftCard from "../components/ShiftCard";

export default function EmployeeDashboard() {
  const { user, shifts, employees } = useAuth();
  const myShifts = shifts.filter(s => s.employeeId === user.id);

  return (
    <EmployeeLayout> 
      <div className="p-6 bg-[#0B0F1A] min-h-screen text-white">
        <h2 className="text-3xl font-bold mb-6 text-blue-400 animate-pulse">
          My Shifts
        </h2>

        {myShifts.length === 0 ? (
          <p className="text-gray-400 text-lg">
            You have no assigned shifts yet.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {myShifts.map(s => (
              <ShiftCard
                key={s.id}
                shift={s}
                employeeName={employees.find(e => e.id === s.employeeId)?.name}
              />
            ))}
          </div>
        )}
      </div>
    </EmployeeLayout>
  );
}
