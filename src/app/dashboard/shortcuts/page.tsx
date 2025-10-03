export default function ShortcutsPage() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-white mb-6">Shortcuts</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          {
            title: 'Quick Reports',
            icon: '📊',
            description: 'View recent reports',
          },
          {
            title: 'Export Data',
            icon: '📥',
            description: 'Download analytics data',
          },
          {
            title: 'User Settings',
            icon: '⚙️',
            description: 'Manage preferences',
          },
          { title: 'API Keys', icon: '🔑', description: 'Manage API access' },
          {
            title: 'Notifications',
            icon: '🔔',
            description: 'Configure alerts',
          },
          { title: 'Templates', icon: '📋', description: 'Report templates' },
        ].map((shortcut, index) => (
          <div
            key={index}
            className="bg-[#1a1d2e] rounded-xl p-6 hover:bg-[#2d3348] transition-colors cursor-pointer"
          >
            <div className="text-4xl mb-4">{shortcut.icon}</div>
            <h3 className="text-xl font-semibold text-white mb-2">
              {shortcut.title}
            </h3>
            <p className="text-gray-400 text-sm">{shortcut.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

