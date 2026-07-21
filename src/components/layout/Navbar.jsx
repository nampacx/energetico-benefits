import { useApp } from '../../context/AppContext';
import { ROLES } from '../../data/mockData';
import { sanitizeImgSrc } from '../../utils/sanitize';

const roleColors = {
  [ROLES.ADMIN]: 'bg-purple-600',
  [ROLES.PUBLISHER]: 'bg-blue-600',
  [ROLES.USER]: 'bg-green-600',
};

const roleLabels = {
  [ROLES.ADMIN]: 'Admin',
  [ROLES.PUBLISHER]: 'Publisher',
  [ROLES.USER]: 'User',
};

export default function Navbar({ title, children }) {
  const { currentUser, logout } = useApp();

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo + title */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-green-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">E</span>
              </div>
              <span className="font-bold text-gray-900 text-lg hidden sm:block">
                Energetico
              </span>
            </div>
            {title && (
              <>
                <span className="text-gray-300">/</span>
                <span className="text-gray-600 font-medium">{title}</span>
              </>
            )}
          </div>

          {/* Center slot */}
          <div className="flex-1 mx-6 hidden md:block">{children}</div>

          {/* User info */}
          {currentUser && (
            <div className="flex items-center gap-3">
              <div className="hidden sm:flex flex-col items-end">
                <span className="text-sm font-medium text-gray-900">
                  {currentUser.name}
                </span>
                <span
                  className={`text-xs text-white px-2 py-0.5 rounded-full ${roleColors[currentUser.role]}`}
                >
                  {roleLabels[currentUser.role]}
                </span>
              </div>
              <img
                src={sanitizeImgSrc(currentUser.avatar)}
                alt={currentUser.name}
                className="w-9 h-9 rounded-full bg-gray-100 border border-gray-200"
              />
              <button
                onClick={logout}
                className="text-sm text-gray-500 hover:text-gray-900 transition-colors ml-1"
                title="Logout"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                  />
                </svg>
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
