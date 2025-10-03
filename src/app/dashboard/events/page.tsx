import { eventsData } from '@/data/mockData';

const categoryColors: Record<string, string> = {
  Navigation: 'bg-cyan-400',
  Interaction: 'bg-purple-400',
  Conversion: 'bg-green-400',
  Engagement: 'bg-orange-400',
  Social: 'bg-pink-400',
};

export default function EventsPage() {
  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-white">Events</h1>
        <div className="text-sm text-gray-400">
          Total Events:{' '}
          {eventsData.reduce((sum, e) => sum + e.count, 0).toLocaleString()}
        </div>
      </div>

      {/* Category Summary */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
        {[
          'Navigation',
          'Interaction',
          'Conversion',
          'Engagement',
          'Social',
        ].map((category) => {
          const categoryEvents = eventsData.filter(
            (e) => e.category === category
          );
          const totalCount = categoryEvents.reduce(
            (sum, e) => sum + e.count,
            0
          );

          return (
            <div key={category} className="bg-[#1a1d2e] rounded-xl p-4">
              <div
                className={`w-3 h-3 rounded-full ${categoryColors[category]} mb-2`}
              />
              <p className="text-sm text-gray-400 mb-1">{category}</p>
              <p className="text-2xl font-bold text-white">
                {totalCount.toLocaleString()}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                {categoryEvents.length} events
              </p>
            </div>
          );
        })}
      </div>

      {/* Events Table */}
      <div className="bg-[#1a1d2e] rounded-xl overflow-hidden">
        <table className="w-full">
          <thead className="bg-[#12141f]">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">
                Event Name
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">
                Category
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">
                Count
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">
                Trend
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">
                Last Triggered
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">
                Status
              </th>
            </tr>
          </thead>
          <tbody>
            {eventsData.map((event) => (
              <tr
                key={event.id}
                className="border-t border-[#2d3348] hover:bg-[#2d3348] transition-colors"
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-2 h-2 rounded-full ${
                        categoryColors[event.category]
                      }`}
                    />
                    <span className="text-white font-medium">{event.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-gray-400 text-sm">
                    {event.category}
                  </span>
                </td>
                <td className="px-6 py-4 text-white">
                  {event.count.toLocaleString()}
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`flex items-center gap-1 ${
                      event.trend.startsWith('+')
                        ? 'text-green-400'
                        : 'text-red-400'
                    }`}
                  >
                    <span>{event.trend.startsWith('+') ? '↑' : '↓'}</span>
                    <span>{event.trend}</span>
                  </span>
                </td>
                <td className="px-6 py-4 text-gray-400 text-sm">
                  {event.lastTriggered}
                </td>
                <td className="px-6 py-4">
                  <span className="px-3 py-1 bg-green-400/20 text-green-400 rounded-full text-xs font-medium">
                    Active
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
