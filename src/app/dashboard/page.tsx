import OverviewChart from '@/components/OverviewChart';
import { deviceData, demographicsData, trafficSources } from '@/data/mockData';

export default function DashboardPage() {
  const totalUsers = deviceData.reduce((sum, d) => sum + d.users, 0);

  return (
    <div className="p-8 space-y-6">
      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-[#1a1d2e] rounded-xl p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-gray-400 text-sm">Page Views</p>
            <div className="text-2xl">👁️</div>
          </div>
          <p className="text-3xl font-bold text-white mb-1">125,680</p>
          <div className="flex items-center gap-1 text-sm">
            <span className="text-green-400">↑ 15.3%</span>
            <span className="text-gray-500">vs last month</span>
          </div>
        </div>

        <div className="bg-[#1a1d2e] rounded-xl p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-gray-400 text-sm">Total Users</p>
            <div className="text-2xl">👥</div>
          </div>
          <p className="text-3xl font-bold text-white mb-1">
            {totalUsers.toLocaleString()}
          </p>
          <div className="flex items-center gap-1 text-sm">
            <span className="text-green-400">↑ 8.2%</span>
            <span className="text-gray-500">vs last month</span>
          </div>
        </div>

        <div className="bg-[#1a1d2e] rounded-xl p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-gray-400 text-sm">Bounce Rate</p>
            <div className="text-2xl">📊</div>
          </div>
          <p className="text-3xl font-bold text-white mb-1">22.5%</p>
          <div className="flex items-center gap-1 text-sm">
            <span className="text-red-400">↓ 2.1%</span>
            <span className="text-gray-500">vs last month</span>
          </div>
        </div>

        <div className="bg-[#1a1d2e] rounded-xl p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-gray-400 text-sm">Avg Session</p>
            <div className="text-2xl">⏱️</div>
          </div>
          <p className="text-3xl font-bold text-white mb-1">04:39</p>
          <div className="flex items-center gap-1 text-sm">
            <span className="text-green-400">↑ 12.5%</span>
            <span className="text-gray-500">vs last month</span>
          </div>
        </div>
      </div>

      {/* Overview Chart */}
      <OverviewChart />

      {/* Bottom Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Devices */}
        <div className="bg-[#1a1d2e] rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Devices</h3>
          <div className="flex items-center justify-center mb-6">
            <div className="relative w-48 h-48">
              <svg viewBox="0 0 100 100" className="transform -rotate-90">
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="#2d3348"
                  strokeWidth="20"
                />
                {deviceData.map((device, index) => {
                  const circumference = 2 * Math.PI * 40;
                  const previousPercentage = deviceData
                    .slice(0, index)
                    .reduce((sum, d) => sum + d.percentage, 0);
                  const dashArray = `${
                    (device.percentage / 100) * circumference
                  } ${circumference}`;
                  const dashOffset =
                    -(previousPercentage / 100) * circumference;

                  return (
                    <circle
                      key={device.type}
                      cx="50"
                      cy="50"
                      r="40"
                      fill="none"
                      stroke={device.color}
                      strokeWidth="20"
                      strokeDasharray={dashArray}
                      strokeDashoffset={dashOffset}
                    />
                  );
                })}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <p className="text-3xl font-bold text-white">
                  {totalUsers.toLocaleString()}
                </p>
                <p className="text-gray-400 text-sm">Total Users</p>
              </div>
            </div>
          </div>
          <div className="space-y-3">
            {deviceData.map((device) => (
              <div
                key={device.type}
                className="flex items-center justify-between"
              >
                <div className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: device.color }}
                  />
                  <span className="text-gray-400 text-sm">{device.type}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-gray-500 text-sm">
                    {device.users.toLocaleString()}
                  </span>
                  <span className="text-white font-medium w-12 text-right">
                    {device.percentage}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Demographics */}
        <div className="bg-[#1a1d2e] rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">
            Age Demographics
          </h3>
          <div className="h-64 flex items-end justify-around gap-2">
            {demographicsData.map((item) => (
              <div
                key={item.ageRange}
                className="flex-1 flex flex-col items-center gap-2 group relative"
              >
                <div
                  className="w-full bg-gradient-to-t from-cyan-400 to-cyan-300 rounded-t transition-all hover:from-cyan-300 hover:to-cyan-200 cursor-pointer"
                  style={{ height: `${item.percentage * 8}px` }}
                />
                <div className="absolute -top-12 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-[#2d3348] px-3 py-1.5 rounded text-xs whitespace-nowrap shadow-lg z-10">
                  <div className="text-white font-bold">
                    {item.count.toLocaleString()}
                  </div>
                  <div className="text-gray-400">{item.percentage}%</div>
                </div>
                <span className="text-gray-400 text-xs">{item.ageRange}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Traffic Sources */}
        <div className="bg-[#1a1d2e] rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">
            Traffic Sources
          </h3>
          <div className="space-y-4">
            {trafficSources.map((source) => (
              <div key={source.source}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-300 text-sm">{source.source}</span>
                  <span className="text-gray-400 text-sm">
                    {source.visitors.toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex-1 bg-[#2d3348] rounded-full h-2.5 overflow-hidden">
                    <div
                      className="h-2.5 rounded-full transition-all"
                      style={{
                        width: `${source.percentage}%`,
                        backgroundColor: source.color,
                      }}
                    />
                  </div>
                  <span className="text-white font-medium w-12 text-right text-sm">
                    {source.percentage}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
