import { conversionFunnelData, topConvertingPages } from '@/data/mockData';

export default function ConversionPage() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-white mb-6">Conversion</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <div className="bg-[#1a1d2e] rounded-xl p-6">
          <p className="text-gray-400 text-sm mb-2">Conversion Rate</p>
          <p className="text-3xl font-bold text-white mb-1">9.43%</p>
          <p className="text-green-400 text-sm">↑ 2.5% from last month</p>
        </div>

        <div className="bg-[#1a1d2e] rounded-xl p-6">
          <p className="text-gray-400 text-sm mb-2">Total Conversions</p>
          <p className="text-3xl font-bold text-white mb-1">
            {conversionFunnelData[
              conversionFunnelData.length - 1
            ].count.toLocaleString()}
          </p>
          <p className="text-green-400 text-sm">↑ 12% from last month</p>
        </div>

        <div className="bg-[#1a1d2e] rounded-xl p-6">
          <p className="text-gray-400 text-sm mb-2">Revenue</p>
          <p className="text-3xl font-bold text-white mb-1">
            $
            {topConvertingPages
              .reduce((sum, p) => sum + p.revenue, 0)
              .toLocaleString()}
          </p>
          <p className="text-green-400 text-sm">↑ 18% from last month</p>
        </div>

        <div className="bg-[#1a1d2e] rounded-xl p-6">
          <p className="text-gray-400 text-sm mb-2">Avg. Order Value</p>
          <p className="text-3xl font-bold text-white mb-1">$37.02</p>
          <p className="text-red-400 text-sm">↓ 1.2% from last month</p>
        </div>
      </div>

      {/* Conversion Funnel */}
      <div className="bg-[#1a1d2e] rounded-xl p-6 mb-6">
        <h3 className="text-lg font-semibold text-white mb-6">
          Conversion Funnel
        </h3>
        <div className="space-y-5">
          {conversionFunnelData.map((stage, index) => {
            const colors = [
              'bg-cyan-400',
              'bg-purple-400',
              'bg-orange-400',
              'bg-pink-400',
              'bg-green-400',
              'bg-blue-400',
            ];

            return (
              <div key={stage.stage}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-8 h-8 ${colors[index]} rounded-full flex items-center justify-center text-white font-bold text-sm`}
                    >
                      {index + 1}
                    </div>
                    <span className="text-white font-medium">
                      {stage.stage}
                    </span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-gray-400 text-sm">
                      {stage.count.toLocaleString()} users ({stage.percentage}%)
                    </span>
                    {stage.dropOff !== undefined && stage.dropOff > 0 && (
                      <span className="text-red-400 text-xs px-2 py-1 bg-red-400/10 rounded">
                        -{stage.dropOff}% drop
                      </span>
                    )}
                  </div>
                </div>
                <div className="relative">
                  <div className="w-full bg-[#2d3348] rounded-full h-5 overflow-hidden">
                    <div
                      className={`${colors[index]} h-5 rounded-full transition-all duration-500 flex items-center justify-end pr-3`}
                      style={{ width: `${stage.percentage}%` }}
                    >
                      {stage.percentage > 15 && (
                        <span className="text-white text-xs font-medium">
                          {stage.percentage}%
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Top Converting Pages */}
      <div className="bg-[#1a1d2e] rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4">
          Top Converting Pages
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-[#2d3348]">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-400">
                  Page
                </th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-400">
                  Visits
                </th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-400">
                  Conversions
                </th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-400">
                  Rate
                </th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-400">
                  Revenue
                </th>
              </tr>
            </thead>
            <tbody>
              {topConvertingPages.map((page, index) => (
                <tr
                  key={index}
                  className="border-b border-[#2d3348] hover:bg-[#2d3348] transition-colors"
                >
                  <td className="px-4 py-4 text-white font-medium">
                    {page.page}
                  </td>
                  <td className="px-4 py-4 text-gray-400">
                    {page.visits.toLocaleString()}
                  </td>
                  <td className="px-4 py-4 text-gray-400">
                    {page.conversions.toLocaleString()}
                  </td>
                  <td className="px-4 py-4">
                    <span className="text-green-400 font-medium">
                      {page.rate}%
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <span className="text-white font-semibold">
                      ${page.revenue.toLocaleString()}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
