
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function AdminLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-black text-white">
      <Sidebar />
      <div className="flex-1 flex flex-col bg-[#0B0F1A]">
        <Navbar />
        <main className="p-6">{children}</main>
      </div>
    </div>
  );
}
