import { useApp } from '../context/AppContext';
import { ROLES } from '../data/mockData';

const roleCards = [
  {
    role: ROLES.ADMIN,
    label: 'Admin',
    icon: '🛡️',
    color: 'from-purple-500 to-purple-700',
    accent: 'bg-purple-500',
    border: 'hover:border-purple-300',
    ring: 'hover:ring-purple-100',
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
    color: 'from-primary-500 to-primary-700',
    accent: 'bg-primary-500',
    border: 'hover:border-primary-300',
    ring: 'hover:ring-primary-100',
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
    color: 'from-energetico-green to-energetico-teal',
    accent: 'bg-energetico-green',
    border: 'hover:border-green-300',
    ring: 'hover:ring-green-100',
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
    <div className="relative min-h-screen bg-gradient-to-b from-primary-50 via-white to-green-50/60 flex flex-col items-center justify-center px-4 py-16 overflow-hidden">
      {/* Soft brand glows echoing the logo's blue → green sweep */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-primary-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-green-200/40 blur-3xl" />

      {/* Hero */}
      <div className="relative text-center mb-12">
        <div className="flex justify-center mb-6">
          <img
            src={`${import.meta.env.BASE_URL}energetico.jpg`}
            alt="Energetico — Administrare Condominii"
            className="w-40 h-40 md:w-48 md:h-48 rounded-3xl object-cover bg-white shadow-xl shadow-primary-500/10 ring-1 ring-gray-100"
          />
        </div>
        <h1 className="text-4xl md:text-5xl font-black tracking-tight text-transparent bg-clip-text bg-energetico-gradient">
          Energetico Benefits
        </h1>
        <p className="mt-4 text-gray-500 text-lg max-w-md mx-auto">
          A demo platform for exclusive member discounts. Select a role to explore the experience.
        </p>
      </div>

      {/* Role cards */}
      <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl">
        {roleCards.map(({ role, label, icon, color, accent, border, ring, description, capabilities }) => (
          <button
            key={role}
            onClick={() => login(role)}
            className={`group relative overflow-hidden text-left bg-white border border-gray-100 ${border} ${ring} rounded-2xl p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:ring-4 cursor-pointer`}
          >
            {/* Top accent bar */}
            <div className={`absolute inset-x-0 top-0 h-1 ${accent}`} />

            {/* Icon */}
            <div
              className={`w-14 h-14 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center text-2xl mb-4 shadow-lg group-hover:scale-110 transition-transform`}
            >
              {icon}
            </div>

            {/* Label */}
            <h2 className="text-xl font-bold text-gray-900 mb-1">{label}</h2>
            <p className="text-gray-500 text-sm mb-4">{description}</p>

            {/* Capabilities */}
            <ul className="space-y-1">
              {capabilities.map((cap) => (
                <li key={cap} className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="text-energetico-green font-bold">✓</span>
                  {cap}
                </li>
              ))}
            </ul>

            {/* CTA */}
            <div
              className={`mt-5 py-2 px-4 rounded-lg bg-gradient-to-r ${color} text-white text-sm font-semibold text-center opacity-95 group-hover:opacity-100 transition-opacity`}
            >
              Enter as {label}
            </div>
          </button>
        ))}
      </div>

      <p className="relative mt-10 text-gray-400 text-sm">
        🚀 This is a frontend-only demo — no real data is stored.
      </p>
    </div>
  );
}
