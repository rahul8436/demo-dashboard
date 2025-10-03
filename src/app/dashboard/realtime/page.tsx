'use client';

import { useEffect, useState } from 'react';
import { realtimePages } from '@/data/mockData';

export default function RealtimePage() {
  const [activeUsers, setActiveUsers] = useState(342);
  const [recentEvents, setRecentEvents] = useState<
    Array<{ time: string; location: string; page: string }>
  >([]);

  useEffect(() => {
    // Simulate real-time user count changes
    const userInterval = setInterval(() => {
      setActiveUsers((prev) => {
        const change = Math.floor(Math.random() * 20) - 8;
        return Math.max(300, Math.min(400, prev + change));
      });
    }, 3000);

    // Simulate real-time events
    const eventInterval = setInterval(() => {
      const locations = [
        'New York, US',
        'London, UK',
        'Tokyo, JP',
        'Paris, FR',
        'Sydney, AU',
        'Toronto, CA',
        'Berlin, DE',
        'Mumbai, IN',
      ];
      const pages = realtimePages.map((p) => p.page);

      setRecentEvents((prev) => {
        const newEvent = {
          time: new Date().toLocaleTimeString(),
          location: locations[Math.floor(Math.random() * locations.length)],
          page: pages[Math.floor(Math.random() * pages.length)],
        };
        return [newEvent, ...prev].slice(0, 30);
      });
    }, 4000);

    return () => {
      clearInterval(userInterval);
      clearInterval(eventInterval);
    };
  }, []);

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-white">Real Time</h1>
        <div className="flex items-center gap-2 px-4 py-2 bg-green-400/20 rounded-full">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          <span className="text-green-400 text-sm font-medium">
            Live Updates
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Active Users */}
        <div className="bg-[#1a1d2e] rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">
            Active Users Right Now
          </h3>
          <div className="text-center">
            <div className="text-7xl font-bold text-cyan-400 mb-3">
              {activeUsers}
            </div>
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
              <span className="text-gray-400">Live</span>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-[#2d3348]">
              <div>
                <p className="text-gray-400 text-sm mb-1">Peak Today</p>
                <p className="text-2xl font-bold text-white">458</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm mb-1">Avg Today</p>
                <p className="text-2xl font-bold text-white">367</p>
              </div>
            </div>
          </div>
        </div>

        {/* Top Pages */}
        <div className="bg-[#1a1d2e] rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">
            Top Active Pages
          </h3>
          <div className="space-y-4">
            {realtimePages.map((item, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-300 text-sm truncate flex-1">
                    {item.page}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-white font-medium">{item.users}</span>
                    <span className="text-gray-500 text-xs">users</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 bg-[#2d3348] rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-cyan-400 to-purple-400 h-2 rounded-full transition-all"
                      style={{
                        width: `${
                          (item.users / realtimePages[0].users) * 100
                        }%`,
                      }}
                    />
                  </div>
                  <span className="text-gray-500 text-xs w-12 text-right">
                    {item.avgTime}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Traffic Sources (Real-time) */}
        <div className="bg-[#1a1d2e] rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">
            Active Traffic Sources
          </h3>
          <div className="space-y-4">
            {[
              { source: 'Direct', users: 145, color: 'bg-cyan-400' },
              { source: 'Organic Search', users: 98, color: 'bg-purple-400' },
              { source: 'Social Media', users: 67, color: 'bg-orange-400' },
              { source: 'Referral', users: 32, color: 'bg-pink-400' },
            ].map((source) => (
              <div key={source.source} className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${source.color}`} />
                <span className="text-gray-300 text-sm flex-1">
                  {source.source}
                </span>
                <div className="flex items-center gap-2">
                  <div className="w-20 bg-[#2d3348] rounded-full h-2">
                    <div
                      className={`${source.color} h-2 rounded-full`}
                      style={{ width: `${(source.users / 145) * 100}%` }}
                    />
                  </div>
                  <span className="text-white font-medium w-8 text-right">
                    {source.users}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-6 border-t border-[#2d3348]">
            <h4 className="text-sm font-semibold text-white mb-3">
              Active Countries
            </h4>
            <div className="flex flex-wrap gap-2">
              {['🇺🇸', '🇬🇧', '🇨🇦', '🇩🇪', '🇫🇷', '🇯🇵', '🇦🇺', '🇮🇳'].map(
                (flag, i) => (
                  <div
                    key={i}
                    className="text-2xl hover:scale-125 transition-transform cursor-pointer"
                  >
                    {flag}
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Events */}
      <div className="bg-[#1a1d2e] rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4">
          Recent Activity Stream
        </h3>
        <div className="space-y-1 max-h-96 overflow-auto">
          {recentEvents.length === 0 ? (
            <div className="text-center text-gray-500 py-8">
              Waiting for activity...
            </div>
          ) : (
            recentEvents.map((event, i) => (
              <div
                key={i}
                className="flex items-center gap-3 text-sm py-2.5 px-3 rounded hover:bg-[#2d3348] transition-colors"
              >
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="text-gray-500 w-20">{event.time}</span>
                <span className="text-gray-400">User from</span>
                <span className="text-cyan-400">{event.location}</span>
                <span className="text-gray-400">viewed</span>
                <span className="text-white font-medium">{event.page}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
