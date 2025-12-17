
import Navbar from "../components/Navbar";


export default function EmployeeLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-gray-100">
   
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="p-6">{children}</main>
      </div>
    </div>
  );
}
