'use client';

import { useState } from 'react';
import { overviewData } from '@/data/mockData';

export default function OverviewChart() {
  const [activeTab, setActiveTab] = useState<'Day' | 'Week' | 'Month' | 'Year'>(
    'Week'
  );

  const currentData =
    activeTab === 'Day'
      ? overviewData.day
      : activeTab === 'Week'
      ? overviewData.week
      : activeTab === 'Month'
      ? overviewData.month
      : overviewData.year;

  const maxValue = Math.max(
    ...currentData.flatMap((d) => [d.value2016, d.value2017])
  );

  return (
    <div className="bg-[#1a1d2e] rounded-xl p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-white">Overview</h2>
        <div className="flex gap-4 items-center">
          <div className="flex gap-6 bg-[#12141f] rounded-lg p-1">
            {['Day', 'Week', 'Month', 'Year'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as typeof activeTab)}
                className={`px-4 py-2 rounded-md transition-all ${
                  activeTab === tab
                    ? 'text-cyan-400 font-medium'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="relative h-80 mt-8">
        {/* Y-axis labels */}
        <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-gray-500 text-sm">
          <span>800</span>
          <span>600</span>
          <span>400</span>
          <span>200</span>
          <span>0</span>
        </div>

        {/* Chart area */}
        <div className="ml-12 h-full relative">
          {/* Grid lines */}
          <div className="absolute inset-0 flex flex-col justify-between">
            {[0, 1, 2, 3, 4].map((i) => (
              <div key={i} className="border-t border-[#2d3348]" />
            ))}
          </div>

          {/* Data visualization */}
          <svg
            className="w-full h-full"
            viewBox="0 0 800 300"
            preserveAspectRatio="none"
          >
            {/* 2016 Line (Cyan) */}
            <polyline
              points={currentData
                .map(
                  (d, i) =>
                    `${(i / (currentData.length - 1)) * 800},${
                      300 - (d.value2016 / maxValue) * 280
                    }`
                )
                .join(' ')}
              fill="none"
              stroke="#22d3ee"
              strokeWidth="2"
            />
            {/* 2016 Points */}
            {currentData.map((d, i) => (
              <circle
                key={`p1-${i}`}
                cx={(i / (currentData.length - 1)) * 800}
                cy={300 - (d.value2016 / maxValue) * 280}
                r="4"
                fill="#22d3ee"
              />
            ))}

            {/* 2017 Line (Purple) */}
            <polyline
              points={currentData
                .map(
                  (d, i) =>
                    `${(i / (currentData.length - 1)) * 800},${
                      300 - (d.value2017 / maxValue) * 280
                    }`
                )
                .join(' ')}
              fill="none"
              stroke="#c084fc"
              strokeWidth="2"
            />
            {/* 2017 Points */}
            {currentData.map((d, i) => (
              <circle
                key={`p2-${i}`}
                cx={(i / (currentData.length - 1)) * 800}
                cy={300 - (d.value2017 / maxValue) * 280}
                r="4"
                fill="#c084fc"
              />
            ))}
          </svg>

          {/* X-axis labels */}
          <div className="flex justify-between mt-4 text-gray-500 text-xs">
            {currentData
              .filter((_, i) =>
                activeTab === 'Day'
                  ? i % 3 === 0
                  : activeTab === 'Year'
                  ? true
                  : true
              )
              .map((d) => (
                <span key={d.date}>{d.date}</span>
              ))}
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="flex gap-6 mt-6 justify-end">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-cyan-400" />
          <span className="text-gray-400 text-sm">2016</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-purple-400" />
          <span className="text-gray-400 text-sm">2017</span>
        </div>
      </div>
    </div>
  );
}
