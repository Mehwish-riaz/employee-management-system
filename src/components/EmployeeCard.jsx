export default function EmployeeCard({ employee }) {
  return (
    <div className="bg-white p-5 rounded shadow hover:shadow-lg transition flex items-center space-x-4">
      <img
        src={employee.photo || "https://i.pravatar.cc/50"}
        alt={employee.name}
        className="w-12 h-12 rounded-full"
      />
      <div className="flex-1">
        <h3 className="font-semibold text-lg">{employee.name}</h3>
        <p className="text-gray-500 text-sm">{employee.role}</p>
        <p className="text-gray-500 text-sm">{employee.department}</p>
      </div>
      <div className="space-x-2">
        <button className="text-blue-600 hover:underline">Edit</button>
        <button className="text-red-600 hover:underline">Delete</button>
      </div>
    </div>
  );
}
