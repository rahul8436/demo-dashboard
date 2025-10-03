import { locationData, browserData, languageData } from '@/data/mockData';

export default function AudiencePage() {
  const totalUsers = locationData.reduce((sum, l) => sum + l.users, 0);
  const totalSessions = locationData.reduce((sum, l) => sum + l.sessions, 0);

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-white">Audience</h1>
        <div className="flex gap-6">
          <div>
            <p className="text-sm text-gray-400">Total Users</p>
            <p className="text-2xl font-bold text-white">
              {totalUsers.toLocaleString()}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-400">Total Sessions</p>
            <p className="text-2xl font-bold text-white">
              {totalSessions.toLocaleString()}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Location */}
        <div className="bg-[#1a1d2e] rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">
            Top Locations
          </h3>
          <div className="space-y-4">
            {locationData.map((location, index) => (
              <div key={location.country}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{location.flag}</span>
                    <span className="text-white">{location.country}</span>
                  </div>
                  <span className="text-gray-400 text-sm">
                    {location.users.toLocaleString()} users
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex-1 bg-[#2d3348] rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-cyan-400 to-purple-400 h-2 rounded-full transition-all"
                      style={{
                        width: `${
                          (location.users / locationData[0].users) * 100
                        }%`,
                      }}
                    />
                  </div>
                  <span className="text-gray-500 text-xs w-16 text-right">
                    {location.sessions.toLocaleString()} sessions
                  </span>
                </div>
                <div className="flex items-center gap-4 mt-1 text-xs text-gray-500">
                  <span>Bounce: {location.bounceRate}%</span>
                  <span>Avg Time: {location.avgDuration}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Browser */}
        <div className="bg-[#1a1d2e] rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">
            Browser Usage
          </h3>
          <div className="space-y-4">
            {browserData.map((browser, index) => {
              const colors = [
                'bg-cyan-400',
                'bg-purple-400',
                'bg-orange-400',
                'bg-pink-400',
                'bg-green-400',
              ];
              return (
                <div key={browser.browser} className="flex items-center gap-4">
                  <div className="w-20 text-white font-medium">
                    {browser.browser}
                  </div>
                  <div className="flex-1 bg-[#2d3348] rounded-full h-3 overflow-hidden">
                    <div
                      className={`${colors[index]} h-3 rounded-full transition-all`}
                      style={{ width: `${browser.percentage}%` }}
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-gray-400 text-sm w-16 text-right">
                      {browser.users.toLocaleString()}
                    </span>
                    <span className="text-white font-medium w-12 text-right">
                      {browser.percentage}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Language Distribution */}
          <h3 className="text-lg font-semibold text-white mt-8 mb-4">
            Language
          </h3>
          <div className="space-y-3">
            {languageData.map((lang) => (
              <div
                key={lang.language}
                className="flex items-center justify-between"
              >
                <span className="text-white">{lang.language}</span>
                <div className="flex items-center gap-3">
                  <div className="w-32 bg-[#2d3348] rounded-full h-2">
                    <div
                      className="bg-cyan-400 h-2 rounded-full"
                      style={{ width: `${lang.percentage}%` }}
                    />
                  </div>
                  <span className="text-gray-400 text-sm w-16 text-right">
                    {lang.users.toLocaleString()}
                  </span>
                  <span className="text-white font-medium w-10 text-right">
                    {lang.percentage}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* New vs Returning */}
      <div className="bg-[#1a1d2e] rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-6">
          User Type Analysis
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-center justify-around">
            <div className="text-center">
              <div className="text-5xl font-bold text-cyan-400 mb-2">6,543</div>
              <div className="text-gray-400 mb-1">New Users</div>
              <div className="text-cyan-400 text-sm">71%</div>
            </div>
            <div className="w-px h-24 bg-[#2d3348]" />
            <div className="text-center">
              <div className="text-5xl font-bold text-purple-400 mb-2">
                2,661
              </div>
              <div className="text-gray-400 mb-1">Returning</div>
              <div className="text-purple-400 text-sm">29%</div>
            </div>
          </div>

          <div className="bg-[#12141f] rounded-lg p-4">
            <p className="text-gray-400 text-sm mb-2">Avg Sessions per User</p>
            <p className="text-3xl font-bold text-white mb-1">3.2</p>
            <p className="text-green-400 text-sm">↑ 18% from last month</p>
          </div>

          <div className="bg-[#12141f] rounded-lg p-4">
            <p className="text-gray-400 text-sm mb-2">Session Duration</p>
            <p className="text-3xl font-bold text-white mb-1">5:24</p>
            <p className="text-green-400 text-sm">↑ 7.5% from last month</p>
          </div>
        </div>
      </div>
    </div>
  );
}
