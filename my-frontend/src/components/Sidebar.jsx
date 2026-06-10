import { Link, useLocation } from 'react-router-dom'

function Sidebar({ onLogout }) {
  const location = useLocation()

  const links = [
    { path: '/dashboard', label: '🏠 Dashboard' },
    { path: '/users',     label: '👥 Users' },
    { path: '/reports',   label: '📊 Reports' },
    { path: '/settings',  label: '⚙️ Settings' },
  ]

  return (
    <aside className="w-64 bg-gray-900 text-white flex flex-col">
      <div className="p-6 border-b border-gray-700">
        <h1 className="text-xl font-bold">My System</h1>
        <p className="text-gray-400 text-sm mt-1">Admin Panel</p>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {links.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={`flex items-center gap-3 px-4 py-2 rounded-lg text-sm transition
              ${location.pathname === link.path
                ? 'bg-blue-600 text-white font-medium'
                : 'text-gray-400 hover:bg-gray-800 hover:text-white'
              }`}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-gray-700">
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-2 rounded-lg text-gray-400 hover:bg-red-600 hover:text-white text-sm transition"
        >
          🚪 Logout
        </button>
      </div>
    </aside>
  )
}

export default Sidebar