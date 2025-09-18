interface POStatsCardProps {
  title: string;
  value: string;
  change: number;
  icon: React.ReactNode;
}

export default function StatsCard({ title, value, change, icon }: POStatsCardProps) {
  const isPositive = change >= 0;
  
  // Determine color based on title
  const getCardColor = () => {
    if (title.includes("Belum Dikirim")) return "bg-red-500/10 text-red-500";
    if (title.includes("Pesanan Selesai")) return "bg-green-500/10 text-green-500";
    if (title.includes("Sebagian Diterima")) return "bg-yellow-500/10 text-yellow-500";
    return "bg-[#00a0e9]/10 text-[#00a0e9]";
  };

  return (
    <div className="bg-gray-900 rounded-lg p-4 shadow">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-300">{title}</p>
          <p className="text-2xl font-bold mt-1">{value}</p>
          {/* <div className={`flex items-center mt-1 ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
            <span className="text-sm">
              {isPositive ? '+' : ''}{change}%
            </span>
            <svg
              className={`w-4 h-4 ml-1 ${isPositive ? 'rotate-0' : 'rotate-180'}`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </div> */}
        </div>
        <div className={`p-3 rounded-full ${getCardColor()}`}>
          {icon}
        </div>
      </div>
    </div>
  );
}