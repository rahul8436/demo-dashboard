'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const menuItems = [
  { name: 'Dashboard', path: '/dashboard', icon: '📊' },
  { name: 'Shortcuts', path: '/dashboard/shortcuts', icon: '⚡' },
  { name: 'Events', path: '/dashboard/events', icon: '📅' },
  { name: 'Real Time', path: '/dashboard/realtime', icon: '🕐' },
  { name: 'Audience', path: '/dashboard/audience', icon: '👥' },
  { name: 'Conversion', path: '/dashboard/conversion', icon: '📈' },
];

export default function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const pathname = usePathname();

  return (
    <div
      className={`${
        isCollapsed ? 'w-20' : 'w-64'
      } bg-[#1a1d2e] h-screen transition-all duration-300 flex flex-col relative`}
    >
      {/* Toggle Button */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -right-3 top-8 bg-[#2d3348] hover:bg-[#3d4358] text-white rounded-full p-1.5 shadow-lg transition-colors z-10"
        aria-label="Toggle Sidebar"
      >
        <svg
          className={`w-4 h-4 transition-transform ${
            isCollapsed ? 'rotate-180' : ''
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <circle cx="12" cy="6" r="1.5" fill="currentColor" />
          <circle cx="12" cy="12" r="1.5" fill="currentColor" />
          <circle cx="12" cy="18" r="1.5" fill="currentColor" />
        </svg>
      </button>

      {/* Logo/Header */}
      <div className="p-6 border-b border-[#2d3348]">
        {isCollapsed ? (
          <div className="text-2xl text-cyan-400 text-center">D</div>
        ) : (
          <h1 className="text-2xl font-bold text-white">Dashboard</h1>
        )}
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const isActive = pathname === item.path;
            return (
              <li key={item.path}>
                <Link
                  href={item.path}
                  className={`flex items-center gap-4 px-4 py-3 rounded-lg transition-all ${
                    isActive
                      ? 'bg-[#2d3348] text-cyan-400'
                      : 'text-gray-400 hover:bg-[#2d3348] hover:text-white'
                  }`}
                  title={isCollapsed ? item.name : ''}
                >
                  <span className="text-xl">{item.icon}</span>
                  {!isCollapsed && (
                    <span className="font-medium">{item.name}</span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}

