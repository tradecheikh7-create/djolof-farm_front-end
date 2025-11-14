'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

export default function AdminLayout({ children }) {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  const navigation = [
    { name: 'Tableau de bord', href: '/admin', icon: '📊' },
    { name: 'Produits', href: '/admin/produits', icon: '📦' },
    { name: 'Commandes', href: '/admin/commandes', icon: '🛒' },
    { name: 'Catégories', href: '/admin/categories', icon: '🏷️' },
    { name: 'Clients', href: '/admin/clients', icon: '👥' },
    { name: 'Statistiques', href: '/admin/statistiques', icon: '📈' },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Top bar */}
      <header className="bg-white shadow-sm">
        <div className="flex justify-between items-center px-6 py-4">
          <div className="flex items-center gap-4">
            <Link href="/" className="text-2xl font-bold text-green-600">
              Djolof Farm
            </Link>
            <span className="text-sm bg-green-100 text-green-800 px-3 py-1 rounded-full font-semibold">
              Admin
            </span>
          </div>
          
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">
              {user?.first_name} {user?.last_name}
            </span>
            <Link 
              href="/"
              className="text-sm text-gray-600 hover:text-gray-900"
            >
              Voir le site
            </Link>
            <button
              onClick={logout}
              className="text-sm text-red-600 hover:text-red-700"
            >
              Déconnexion
            </button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white shadow-sm min-h-screen">
          <nav className="p-4 space-y-2">
            {navigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                    isActive
                      ? 'bg-green-50 text-green-600 font-semibold'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <span className="text-xl">{item.icon}</span>
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </aside>

        {/* Main content */}
        <main className="flex-1 p-8">
          {children}
        </main>
      </div>
    </div>
  );
}