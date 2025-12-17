
export default function ShiftCard({ shift, employeeName }) {

  
  const formatTime = (time) => {
    if (!time) return "";
    const [hour, minute] = time.split(":");
    let h = parseInt(hour);
    const ampm = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12;
    return `${h}:${minute} ${ampm}`;
  };

  return (
    <div className="bg-[#1A1F2B] p-5 rounded-xl shadow-[0_0_20px_#3b82f680] border border-blue-500/30">
      <h3 className="text-xl font-semibold mb-2 text-blue-400">{employeeName}</h3>
      <p className="text-gray-300 mb-1"><span className="font-semibold">Role:</span> {shift.role}</p>
      <p className="text-gray-300 mb-1"><span className="font-semibold">Date:</span> {shift.date}</p>
      <p className="text-gray-300 mb-1">
        <span className="font-semibold">Time:</span> {formatTime(shift.start)} - {formatTime(shift.end)}
      </p>
      <p className="text-gray-300"><span className="font-semibold">Location:</span> {shift.location}</p>
    </div>
  );
}
