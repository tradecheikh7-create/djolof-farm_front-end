'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import { useRouter, usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

export default function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const { getItemCount } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isBlogMenuOpen, setIsBlogMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    router.push('/');
    setIsMobileMenuOpen(false);
    setIsUserMenuOpen(false);
  };

  // Sous-menu du Blog
  const blogSubmenu = [
    { href: '/blog', label: 'Tous les articles', icon: '📚' },
    { href: '/blog?category=nutrition', label: 'Nutrition', icon: '🥗' },
    { href: '/blog?category=recettes', label: 'Recettes', icon: '👩‍🍳' },
    { href: '/blog?category=innovation', label: 'Innovation', icon: '🚀' },
    { href: '/blog?category=durabilite', label: 'Durabilité', icon: '🌍' },
    { href: '/newsletter', label: 'Newsletter', icon: '✉️', highlight: true }
  ];

  const navItems = [
    { href: '/', label: 'Accueil' },
    { href: '/produits', label: 'Produits' },
    { href: '/blog', label: 'Blog', hasSubmenu: true },
    { href: '/devenir-partenaire', label: 'Devenir Partenaire', highlight: true },
    { href: '/panier', label: 'Panier', showBadge: true },
  ];

  const isActiveLink = (href) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-100' 
          : 'bg-white/90 backdrop-blur-sm'
      }`}>
        {/* CONTAINER POUR LIMITER LA LARGEUR */}
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            {/* Logo à gauche */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Link 
                href="/" 
                className="flex items-center group"
              >
                {/* Logo Image */}
                <div className="relative">
                  <Image 
                    src="/images/logo/logo-P.png"
                    alt="Djolof Farm Logo"
                    width={120}
                    height={40}
                    className="object-contain transition-transform duration-300 group-hover:scale-105"
                    priority
                  />
                </div>
              </Link>
            </motion.div>

            {/* Navigation desktop - AU CENTRE */}
            <nav className="hidden lg:flex items-center gap-8">
              {navItems.map((item) => (
                <div key={item.href} className="relative group">
                  {item.hasSubmenu ? (
                    // Menu Blog avec sous-menu
                    <div
                      onMouseEnter={() => setIsBlogMenuOpen(true)}
                      onMouseLeave={() => setIsBlogMenuOpen(false)}
                      className="relative"
                    >
                      <Link
                        href={item.href}
                        className={`relative px-1 py-2 font-medium transition-all duration-200 group flex items-center gap-1 ${
                          isActiveLink(item.href)
                            ? 'text-green-700'
                            : 'text-gray-600 hover:text-green-600'
                        }`}
                      >
                        {item.label}
                        <motion.span
                          animate={{ rotate: isBlogMenuOpen ? 180 : 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          ▼
                        </motion.span>

                        {/* Indicateur de page active */}
                        {isActiveLink(item.href) && (
                          <motion.div
                            className="absolute bottom-0 left-0 right-0 h-0.5 bg-green-600 rounded-full"
                            layoutId="activeIndicator"
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                          />
                        )}

                        {/* Effet de hover */}
                        <motion.div
                          className="absolute inset-0 bg-green-50 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 -z-10"
                          whileHover={{ opacity: 1 }}
                        />
                      </Link>

                      {/* Sous-menu Blog */}
                      <AnimatePresence>
                        {isBlogMenuOpen && (
                          <motion.div
                            className="absolute top-full left-0 mt-2 w-64 bg-white rounded-2xl shadow-2xl border border-gray-100 z-50 overflow-hidden"
                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                            transition={{ duration: 0.2 }}
                          >
                            {/* En-tête du sous-menu Blog */}
                            <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 border-b border-gray-100">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-green-600 rounded-xl flex items-center justify-center text-white text-lg">
                                  📝
                                </div>
                                <div>
                                  <p className="font-semibold text-gray-900">Blog Djolof Farm</p>
                                  <p className="text-sm text-gray-600">Découvrez nos articles</p>
                                </div>
                              </div>
                            </div>

                            {/* Options du sous-menu */}
                            <div className="p-2">
                              {blogSubmenu.map((subItem) => (
                                <Link
                                  key={subItem.href}
                                  href={subItem.href}
                                  className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-colors group ${
                                    subItem.highlight
                                      ? 'bg-yellow-50 text-yellow-700 hover:bg-yellow-100'
                                      : 'text-gray-700 hover:bg-green-50'
                                  }`}
                                  onClick={() => setIsBlogMenuOpen(false)}
                                >
                                  <span className="text-xl">{subItem.icon}</span>
                                  <div className="flex-1">
                                    <div className="font-medium text-sm">{subItem.label}</div>
                                  </div>
                                  {subItem.highlight && (
                                    <span className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse" />
                                  )}
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    // Autres menus sans sous-menu
                    <Link
                      href={item.href}
                      className={`relative px-1 py-2 font-medium transition-all duration-200 group ${
                        isActiveLink(item.href)
                          ? item.highlight ? 'text-yellow-600' : 'text-green-700'
                          : item.highlight 
                            ? 'text-yellow-600 hover:text-yellow-700' 
                            : 'text-gray-600 hover:text-green-600'
                      }`}
                    >
                      {item.highlight && (
                        <motion.span
                          className="absolute -top-1 -right-2 w-2 h-2 bg-yellow-400 rounded-full animate-pulse"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 1 }}
                        />
                      )}
                      
                      {item.label}
                      
                      {/* Badge pour le panier */}
                      {item.showBadge && getItemCount() > 0 && (
                        <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold shadow-lg">
                          {getItemCount()}
                        </span>
                      )}

                      {/* Indicateur de page active */}
                      {isActiveLink(item.href) && (
                        <motion.div
                          className={`absolute bottom-0 left-0 right-0 h-0.5 rounded-full ${
                            item.highlight ? 'bg-yellow-500' : 'bg-green-600'
                          }`}
                          layoutId="activeIndicator"
                          transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        />
                      )}

                      {/* Effet de hover */}
                      <motion.div
                        className={`absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 -z-10 ${
                          item.highlight ? 'bg-yellow-50' : 'bg-green-50'
                        }`}
                        whileHover={{ opacity: 1 }}
                      />
                    </Link>
                  )}
                </div>
              ))}
            </nav>

            {/* Section utilisateur - À DROITE */}
            <div className="flex items-center gap-4">
              {user ? (
                <motion.div 
                  className="flex items-center gap-4"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  {/* Avatar utilisateur - Version épurée */}
                  <div className="relative">
                    <button
                      onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                      className="flex items-center gap-2 p-2 rounded-xl hover:bg-gray-100 transition-colors duration-200 group"
                    >
                      {/* Avatar circulaire */}
                      <div className="w-10 h-10 bg-gradient-to-br from-green-600 to-green-700 rounded-full flex items-center justify-center text-white font-semibold shadow-lg cursor-pointer group-hover:shadow-xl transition-all duration-300">
                        {user.first_name?.[0]}{user.last_name?.[0]}
                      </div>
                      
                      {/* Nom utilisateur seulement sur desktop */}
                      <div className="hidden lg:block text-left">
                        <div className="text-sm font-semibold text-gray-800 leading-none">
                          {user.first_name}
                        </div>
                      </div>
                    </button>
                    
                    {/* Menu dropdown utilisateur */}
                    <AnimatePresence>
                      {isUserMenuOpen && (
                        <motion.div
                          className="absolute top-full right-0 mt-2 w-64 bg-white rounded-2xl shadow-2xl border border-gray-100 z-50 overflow-hidden"
                          initial={{ opacity: 0, y: -10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -10, scale: 0.95 }}
                          transition={{ duration: 0.2 }}
                        >
                          {/* En-tête du menu utilisateur */}
                          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 border-b border-gray-100">
                            <div className="flex items-center gap-3">
                              <div className="w-12 h-12 bg-gradient-to-br from-green-600 to-green-700 rounded-full flex items-center justify-center text-white font-semibold text-lg">
                                {user.first_name?.[0]}{user.last_name?.[0]}
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="font-semibold text-gray-900 truncate">
                                  {user.first_name} {user.last_name}
                                </p>
                                <p className="text-sm text-gray-600 truncate">{user.email}</p>
                              </div>
                            </div>
                          </div>

                          {/* Options du menu */}
                          <div className="p-2">
                            {/* NOUVEAU : Lien Tableau de Bord */}
                            <Link 
                              href="/tableau-de-bord" 
                              className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-green-50 text-gray-700 transition-colors group"
                              onClick={() => setIsUserMenuOpen(false)}
                            >
                              <div className="w-8 h-8 bg-gradient-to-br from-yellow-100 to-yellow-200 rounded-lg flex items-center justify-center text-yellow-600 group-hover:bg-yellow-600 group-hover:text-white transition-colors">
                                📊
                              </div>
                              <div>
                                <div className="font-medium">Tableau de bord</div>
                                <div className="text-xs text-gray-500">Vue d'ensemble</div>
                              </div>
                            </Link>

                            <Link 
                              href="/profil" 
                              className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-green-50 text-gray-700 transition-colors group"
                              onClick={() => setIsUserMenuOpen(false)}
                            >
                              <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors">
                                👤
                              </div>
                              <div>
                                <div className="font-medium">Mon profil</div>
                                <div className="text-xs text-gray-500">Gérer mon compte</div>
                              </div>
                            </Link>

                            <Link 
                              href="/commandes" 
                              className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-green-50 text-gray-700 transition-colors group"
                              onClick={() => setIsUserMenuOpen(false)}
                            >
                              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                📦
                              </div>
                              <div>
                                <div className="font-medium">Mes commandes</div>
                                <div className="text-xs text-gray-500">Historique et suivi</div>
                              </div>
                            </Link>

                            {user.role === 'admin' && (
                              <Link 
                                href="/admin" 
                                className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-green-50 text-gray-700 transition-colors group"
                                onClick={() => setIsUserMenuOpen(false)}
                              >
                                <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                                  ⚙️
                                </div>
                                <div>
                                  <div className="font-medium">Administration</div>
                                  <div className="text-xs text-gray-500">Gérer la plateforme</div>
                                </div>
                              </Link>
                            )}

                            <div className="border-t border-gray-100 mt-2 pt-2">
                              <button
                                onClick={handleLogout}
                                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-red-50 text-red-600 transition-colors group"
                              >
                                <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center group-hover:bg-red-600 group-hover:text-white transition-colors">
                                  🚪
                                </div>
                                <div>
                                  <div className="font-medium">Déconnexion</div>
                                  <div className="text-xs text-red-500">Se déconnecter</div>
                                </div>
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  className="flex items-center gap-3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <Link 
                    href="/connexion" 
                    className="px-6 py-2.5 text-green-700 font-semibold rounded-xl hover:bg-green-50 transition-all duration-200 border border-green-200 hover:border-green-300"
                  >
                    Connexion
                  </Link>
                  <Link 
                    href="/inscription" 
                    className="px-6 py-2.5 bg-gradient-to-r from-green-600 to-green-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 hover:from-green-700 hover:to-green-800"
                  >
                    Inscription
                  </Link>
                </motion.div>
              )}

              {/* Bouton menu mobile */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="w-6 h-6 flex flex-col justify-center gap-1">
                  <span className={`w-full h-0.5 bg-gray-600 rounded-full transition-all duration-300 ${
                    isMobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''
                  }`} />
                  <span className={`w-full h-0.5 bg-gray-600 rounded-full transition-all duration-300 ${
                    isMobileMenuOpen ? 'opacity-0' : 'opacity-100'
                  }`} />
                  <span className={`w-full h-0.5 bg-gray-600 rounded-full transition-all duration-300 ${
                    isMobileMenuOpen ? '-rotate-45 -translate-y-1.5' : ''
                  }`} />
                </div>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Menu mobile */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Overlay */}
            <motion.div
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
            />
            
            {/* Menu */}
            <motion.div
              className="fixed top-20 right-4 left-4 bg-white rounded-2xl shadow-2xl border border-gray-100 z-50 lg:hidden"
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <div className="p-4">
                {/* Navigation mobile */}
                <nav className="space-y-2">
                  {navItems.map((item) => (
                    <div key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 ${
                          isActiveLink(item.href)
                            ? item.highlight 
                              ? 'bg-yellow-50 text-yellow-700 border border-yellow-200' 
                              : 'bg-green-50 text-green-700 border border-green-200'
                            : 'text-gray-600 hover:bg-gray-50'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          {item.highlight && (
                            <span className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse" />
                          )}
                          <span className="font-medium">{item.label}</span>
                        </div>
                        {item.showBadge && getItemCount() > 0 && (
                          <span className="bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center font-bold">
                            {getItemCount()}
                          </span>
                        )}
                      </Link>

                      {/* Sous-menu Blog en mobile */}
                      {item.hasSubmenu && (
                        <div className="ml-6 mt-2 space-y-1 border-l-2 border-green-200 pl-4">
                          {blogSubmenu.map((subItem) => (
                            <Link
                              key={subItem.href}
                              href={subItem.href}
                              onClick={() => setIsMobileMenuOpen(false)}
                              className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                                subItem.highlight
                                  ? 'bg-yellow-50 text-yellow-700'
                                  : 'text-gray-600 hover:bg-green-50'
                              }`}
                            >
                              <span>{subItem.icon}</span>
                              <span>{subItem.label}</span>
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </nav>

                {/* Section utilisateur mobile */}
                <div className="mt-6 pt-6 border-t border-gray-100">
                  {user ? (
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 px-4 py-3 bg-gray-50 rounded-xl">
                        <div className="w-10 h-10 bg-gradient-to-br from-green-600 to-green-700 rounded-full flex items-center justify-center text-white font-semibold">
                          {user.first_name?.[0]}{user.last_name?.[0]}
                        </div>
                        <div className="flex-1">
                          <div className="font-semibold text-gray-800">
                            {user.first_name} {user.last_name}
                          </div>
                          <div className="text-sm text-gray-500">
                            {user.email}
                          </div>
                        </div>
                      </div>
                      
                      {/* NOUVEAU : Lien Tableau de Bord Mobile */}
                      <Link
                        href="/tableau-de-bord"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-yellow-50 text-yellow-700 rounded-xl font-medium hover:bg-yellow-100 transition-colors"
                      >
                        <span>📊</span>
                        Tableau de bord
                      </Link>

                      <Link
                        href="/profil"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-green-50 text-green-700 rounded-xl font-medium hover:bg-green-100 transition-colors"
                      >
                        <span>👤</span>
                        Mon profil
                      </Link>
                      
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-red-50 text-red-600 rounded-xl font-medium hover:bg-red-100 transition-colors"
                      >
                        <span>🚪</span>
                        Déconnexion
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-3">
                      <Link
                        href="/connexion"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="px-4 py-3 text-green-700 font-medium text-center rounded-xl hover:bg-green-50 transition-colors border border-green-200"
                      >
                        Connexion
                      </Link>
                      <Link
                        href="/inscription"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="px-4 py-3 bg-gradient-to-r from-green-600 to-green-700 text-white font-medium text-center rounded-xl shadow-lg hover:from-green-700 hover:to-green-800 transition-all"
                      >
                        Inscription
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Espace pour le header fixe */}
      <div className="h-20" />
    </>
  );
}