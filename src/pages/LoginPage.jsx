import { useApp } from '../context/AppContext';
import { ROLES } from '../data/mockData';

const roleCards = [
  {
    role: ROLES.ADMIN,
    label: 'Admin',
    icon: '🛡️',
    color: 'from-purple-500 to-purple-700',
    border: 'border-purple-200 hover:border-purple-400',
    bg: 'hover:bg-purple-50',
    description: 'Manage users, roles, and all platform content.',
    capabilities: [
      'Onboard & manage users',
      'Assign roles',
      'View all discounts',
      'Manage platform content',
    ],
  },
  {
    role: ROLES.PUBLISHER,
    label: 'Publisher',
    icon: '🏪',
    color: 'from-blue-500 to-blue-700',
    border: 'border-blue-200 hover:border-blue-400',
    bg: 'hover:bg-blue-50',
    description: 'Manage your business profile and discount offers.',
    capabilities: [
      'Edit business profile',
      'Create new discounts',
      'Manage your discounts',
      'Track active campaigns',
    ],
  },
  {
    role: ROLES.USER,
    label: 'User',
    icon: '👤',
    color: 'from-green-500 to-green-700',
    border: 'border-green-200 hover:border-green-400',
    bg: 'hover:bg-green-50',
    description: 'Discover and browse exclusive member discounts.',
    capabilities: [
      'Browse all discounts',
      'Search & filter offers',
      'Manage your profile',
      'View latest deals',
    ],
  },
];

export default function LoginPage() {
  const { login } = useApp();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 flex flex-col items-center justify-center px-4">
      {/* Hero */}
      <div className="text-center mb-12">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-green-400 rounded-xl flex items-center justify-center shadow-lg">
            <span className="text-white font-black text-xl">E</span>
          </div>
          <h1 className="text-4xl font-black text-white tracking-tight">
            Energetico <span className="text-green-400">Benefits</span>
          </h1>
        </div>
        <p className="text-slate-400 text-lg max-w-md">
          A demo platform for exclusive member discounts. Select a role to explore the experience.
        </p>
      </div>

      {/* Role cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl">
        {roleCards.map(({ role, label, icon, color, border, bg, description, capabilities }) => (
          <button
            key={role}
            onClick={() => login(role)}
            className={`group text-left bg-white/5 backdrop-blur-sm border ${border} ${bg} rounded-2xl p-6 transition-all duration-200 hover:scale-105 hover:shadow-2xl cursor-pointer`}
          >
            {/* Icon */}
            <div
              className={`w-14 h-14 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center text-2xl mb-4 shadow-lg group-hover:scale-110 transition-transform`}
            >
              {icon}
            </div>

            {/* Label */}
            <h2 className="text-xl font-bold text-white mb-1">{label}</h2>
            <p className="text-slate-400 text-sm mb-4">{description}</p>

            {/* Capabilities */}
            <ul className="space-y-1">
              {capabilities.map((cap) => (
                <li key={cap} className="flex items-center gap-2 text-sm text-slate-300">
                  <span className="text-green-400">✓</span>
                  {cap}
                </li>
              ))}
            </ul>

            {/* CTA */}
            <div
              className={`mt-5 py-2 px-4 rounded-lg bg-gradient-to-r ${color} text-white text-sm font-semibold text-center opacity-90 group-hover:opacity-100 transition-opacity`}
            >
              Enter as {label}
            </div>
          </button>
        ))}
      </div>

      <p className="mt-8 text-slate-600 text-sm">
        🚀 This is a frontend-only demo — no real data is stored.
      </p>
    </div>
  );
}
