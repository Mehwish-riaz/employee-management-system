export default function StatCard({ title, value, icon }) {
  return (
    <div className="bg-black/50 backdrop-blur-xl border border-blue-500/20 rounded-2xl p-6
      shadow-[0_0_25px_#3b82f640] hover:scale-105 transition">
      <div className="flex justify-between items-center">
        <div>
          <p className="text-gray-400">{title}</p>
          <h2 className="text-3xl font-bold text-blue-400">{value}</h2>
        </div>
        <div className="text-blue-400">{icon}</div>
      </div>
    </div>
  );
}
