// Mock data for the Energetico Benefits demo application

export const ROLES = {
  ADMIN: 'admin',
  PUBLISHER: 'publisher',
  USER: 'user',
};

export const mockUsers = [
  {
    id: 'u1',
    name: 'Alice Admin',
    email: 'alice@energetico.com',
    role: ROLES.ADMIN,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alice',
    address: 'Energetico HQ, Vienna, Austria',
    active: true,
    createdAt: '2024-01-15',
  },
  {
    id: 'u2',
    name: 'Peak Coffee',
    email: 'hello@peakcoffee.com',
    role: ROLES.PUBLISHER,
    avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=peakcoffee',
    address: 'Mariahilfer Straße 12, 1060 Vienna',
    active: true,
    createdAt: '2024-02-01',
  },
  {
    id: 'u3',
    name: 'FitLife Gym',
    email: 'info@fitlifegym.at',
    role: ROLES.PUBLISHER,
    avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=fitlifegym',
    address: 'Praterstraße 5, 1020 Vienna',
    active: true,
    createdAt: '2024-02-10',
  },
  {
    id: 'u4',
    name: 'Urban Bites',
    email: 'contact@urbanbites.at',
    role: ROLES.PUBLISHER,
    avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=urbanbites',
    address: 'Naschmarkt 23, 1040 Vienna',
    active: false,
    createdAt: '2024-02-20',
  },
  {
    id: 'u5',
    name: 'Max Mustermann',
    email: 'max@example.com',
    role: ROLES.USER,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=max',
    address: 'Ringstraße 7, 1010 Vienna',
    active: true,
    createdAt: '2024-03-01',
  },
  {
    id: 'u6',
    name: 'Sophie Klein',
    email: 'sophie@example.com',
    role: ROLES.USER,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sophie',
    address: 'Favoritenstraße 45, 1100 Vienna',
    active: true,
    createdAt: '2024-03-05',
  },
  {
    id: 'u7',
    name: 'Tom Berger',
    email: 'tom@example.com',
    role: ROLES.USER,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=tom',
    address: 'Währinger Straße 22, 1090 Vienna',
    active: false,
    createdAt: '2024-03-10',
  },
];

export const mockDiscounts = [
  {
    id: 'd1',
    publisherId: 'u2',
    publisherName: 'Peak Coffee',
    publisherAvatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=peakcoffee',
    title: '20% Off All Specialty Coffees',
    description:
      'Enjoy 20% off our entire range of specialty single-origin coffees. Choose from Ethiopian, Colombian, and Brazilian blends. Perfect for your morning boost!',
    images: [
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80',
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=80',
    ],
    startDate: '2024-11-01',
    endDate: '2024-12-31',
    category: 'Food & Drink',
    publishedAt: '2024-10-28',
    active: true,
  },
  {
    id: 'd2',
    publisherId: 'u2',
    publisherName: 'Peak Coffee',
    publisherAvatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=peakcoffee',
    title: 'Buy 2 Get 1 Free – Pastries',
    description:
      'Grab any two of our freshly-baked pastries and get the third one on us! Available every day until stocks last. Treat yourself or share with a friend.',
    images: [
      'https://images.unsplash.com/photo-1517433670267-08bbd4be890f?w=800&q=80',
    ],
    startDate: '2024-11-15',
    endDate: '2025-01-15',
    category: 'Food & Drink',
    publishedAt: '2024-11-10',
    active: true,
  },
  {
    id: 'd3',
    publisherId: 'u3',
    publisherName: 'FitLife Gym',
    publisherAvatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=fitlifegym',
    title: 'First Month Free – New Membership',
    description:
      'Sign up for a 3-month membership and get your first month completely free! All facilities included: weights, cardio, sauna, and group classes.',
    images: [
      'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80',
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80',
    ],
    startDate: '2025-01-01',
    endDate: '2025-03-31',
    category: 'Health & Fitness',
    publishedAt: '2024-12-15',
    active: true,
  },
  {
    id: 'd4',
    publisherId: 'u3',
    publisherName: 'FitLife Gym',
    publisherAvatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=fitlifegym',
    title: '30% Off Personal Training Sessions',
    description:
      'Book any personal training package and receive 30% off. Our certified trainers will create a tailored workout plan just for you. Ideal for beginners and pros alike.',
    images: [
      'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80',
    ],
    startDate: '2024-12-01',
    endDate: '2025-02-28',
    category: 'Health & Fitness',
    publishedAt: '2024-11-25',
    active: true,
  },
  {
    id: 'd5',
    publisherId: 'u4',
    publisherName: 'Urban Bites',
    publisherAvatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=urbanbites',
    title: 'Lunch Special – 15% Off',
    description:
      'Visit us between 12:00 and 15:00 on weekdays and get 15% off your entire lunch order. Fresh ingredients, bold flavors, quick service.',
    images: [
      'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80',
    ],
    startDate: '2024-09-01',
    endDate: '2024-10-31',
    category: 'Food & Drink',
    publishedAt: '2024-08-25',
    active: false,
  },
];

export const CATEGORIES = [
  'All',
  'Food & Drink',
  'Health & Fitness',
  'Shopping',
  'Entertainment',
  'Travel',
  'Services',
];

// Current logged-in user sessions (demo: start as "user")
export const demoSessions = {
  admin: mockUsers.find((u) => u.role === ROLES.ADMIN),
  publisher: mockUsers.find((u) => u.role === ROLES.PUBLISHER && u.active),
  user: mockUsers.find((u) => u.role === ROLES.USER && u.active),
};
