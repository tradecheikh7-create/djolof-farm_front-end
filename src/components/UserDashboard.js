'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useUserDashboard } from '@/hooks/useUserDashboard';
import { useAuth } from '@/context/AuthContext';

const UserDashboard = () => {
  const { user } = useAuth();
  const { userStats, recentOrders, loading, error, refreshData } = useUserDashboard(user?.id);
  const [activeTab, setActiveTab] = useState('overview');

  if (loading) {
    return (
      <div className="min-h-96 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-green-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement de votre tableau de bord...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-96 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 text-4xl mb-4">⚠️</div>
          <p className="text-red-600 mb-4">{error}</p>
          <button
            onClick={refreshData}
            className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
          >
            Réessayer
          </button>
        </div>
      </div>
    );
  }

  const StatCard = ({ icon, title, value, subtitle, color = 'green' }) => (
    <motion.div
      className={`bg-white rounded-2xl p-6 shadow-lg border-l-4 ${
        color === 'green' ? 'border-green-500' : 
        color === 'blue' ? 'border-blue-500' : 
        color === 'yellow' ? 'border-yellow-500' : 
        'border-purple-500'
      }`}
      whileHover={{ y: -5, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm font-medium mb-1">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
          {subtitle && <p className="text-gray-500 text-xs mt-1">{subtitle}</p>}
        </div>
        <div className={`text-2xl ${
          color === 'green' ? 'text-green-500' : 
          color === 'blue' ? 'text-blue-500' : 
          color === 'yellow' ? 'text-yellow-500' : 
          'text-purple-500'
        }`}>
          {icon}
        </div>
      </div>
    </motion.div>
  );

  const OrderStatusBadge = ({ status }) => {
    const statusConfig = {
      delivered: { label: 'Livrée', color: 'bg-green-100 text-green-800' },
      processing: { label: 'En cours', color: 'bg-blue-100 text-blue-800' },
      pending: { label: 'En attente', color: 'bg-yellow-100 text-yellow-800' },
      cancelled: { label: 'Annulée', color: 'bg-red-100 text-red-800' }
    };
    
    const config = statusConfig[status] || statusConfig.pending;
    
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${config.color}`}>
        {config.label}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* En-tête */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Bonjour, {user?.first_name} 👋
              </h1>
              <p className="text-gray-600">
                Voici votre activité récente avec Djolof Farm
              </p>
            </div>
            <Link
              href="/produits"
              className="mt-4 md:mt-0 bg-green-600 text-white px-6 py-3 rounded-xl hover:bg-green-700 transition-colors font-semibold flex items-center gap-2"
            >
              <span>🛒</span>
              Nouvelle commande
            </Link>
          </div>
        </motion.div>

        {/* Navigation par onglets */}
        <div className="mb-8">
          <div className="flex space-x-1 bg-white rounded-2xl p-2 shadow-lg">
            {[
              { id: 'overview', label: 'Vue d\'ensemble', icon: '📊' },
              { id: 'orders', label: 'Mes commandes', icon: '📦' },
              { id: 'favorites', label: 'Favoris', icon: '❤️' },
              { id: 'settings', label: 'Paramètres', icon: '⚙️' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl transition-all ${
                  activeTab === tab.id
                    ? 'bg-green-500 text-white shadow-md'
                    : 'text-gray-600 hover:text-green-600 hover:bg-green-50'
                }`}
              >
                <span>{tab.icon}</span>
                <span className="font-semibold">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Contenu des onglets */}
        {activeTab === 'overview' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            {/* Cartes de statistiques */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard
                icon="📦"
                title="Commandes totales"
                value={userStats.totalOrders}
                subtitle="Cette année"
                color="blue"
              />
              <StatCard
                icon="💰"
                title="Total dépensé"
                value={`${userStats.totalSpent.toLocaleString()} FCFA`}
                subtitle="Économies: 2.500 FCFA"
                color="green"
              />
              <StatCard
                icon="⭐"
                title="Produit préféré"
                value={userStats.favoriteProduct}
                subtitle="Le plus acheté"
                color="yellow"
              />
              <StatCard
                icon="🎯"
                title="Niveau fidélité"
                value="Bronze"
                subtitle="150 pts jusqu'au Silver"
                color="purple"
              />
            </div>

            {/* Graphique simple d'activité */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <h3 className="text-lg font-semibold mb-4">Activité mensuelle</h3>
                <div className="space-y-3">
                  {userStats.monthlyOrders.map((monthData, index) => (
                    <div key={monthData.month} className="flex items-center justify-between">
                      <span className="text-gray-600">{monthData.month}</span>
                      <div className="flex items-center gap-4">
                        <div className="w-32 bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-green-500 h-2 rounded-full"
                            style={{ width: `${(monthData.orders / 6) * 100}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-semibold w-12 text-right">
                          {monthData.orders} cmd
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions rapides */}
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <h3 className="text-lg font-semibold mb-4">Actions rapides</h3>
                <div className="grid grid-cols-2 gap-4">
                  <Link
                    href="/profil"
                    className="p-4 border-2 border-gray-200 rounded-xl hover:border-green-500 hover:bg-green-50 transition-colors text-center"
                  >
                    <div className="text-2xl mb-2">👤</div>
                    <div className="font-semibold text-sm">Mon profil</div>
                  </Link>
                  <Link
                    href="/commander"
                    className="p-4 border-2 border-gray-200 rounded-xl hover:border-green-500 hover:bg-green-50 transition-colors text-center"
                  >
                    <div className="text-2xl mb-2">🛒</div>
                    <div className="font-semibold text-sm">Commander</div>
                  </Link>
                  <Link
                    href="/aide"
                    className="p-4 border-2 border-gray-200 rounded-xl hover:border-green-500 hover:bg-green-50 transition-colors text-center"
                  >
                    <div className="text-2xl mb-2">❓</div>
                    <div className="font-semibold text-sm">Aide</div>
                  </Link>
                  <button
                    onClick={refreshData}
                    className="p-4 border-2 border-gray-200 rounded-xl hover:border-green-500 hover:bg-green-50 transition-colors text-center"
                  >
                    <div className="text-2xl mb-2">🔄</div>
                    <div className="font-semibold text-sm">Actualiser</div>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'orders' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white rounded-2xl shadow-lg overflow-hidden"
          >
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold">Historique des commandes</h2>
              <p className="text-gray-600 text-sm">Vos dernières commandes Djolof Farm</p>
            </div>

            <div className="divide-y divide-gray-100">
              {recentOrders.map((order) => (
                <div key={order.id} className="p-6 hover:bg-gray-50 transition-colors">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-3">
                        <h3 className="font-semibold text-gray-900">{order.id}</h3>
                        <OrderStatusBadge status={order.status} />
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                        <div>
                          <p className="text-gray-600">Date</p>
                          <p className="font-semibold">
                            {new Date(order.date).toLocaleDateString('fr-FR', {
                              day: 'numeric',
                              month: 'long',
                              year: 'numeric'
                            })}
                          </p>
                        </div>
                        
                        <div>
                          <p className="text-gray-600">Articles</p>
                          <p className="font-semibold">
                            {order.items.map(item => item.name).join(', ')}
                          </p>
                        </div>
                        
                        <div>
                          <p className="text-gray-600">Total</p>
                          <p className="font-semibold text-green-600">
                            {order.total.toLocaleString()} FCFA
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 md:mt-0 flex gap-2">
                      <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm font-semibold">
                        Détails
                      </button>
                      {order.status === 'delivered' && (
                        <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-semibold">
                          Commander à nouveau
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {recentOrders.length === 0 && (
              <div className="text-center py-12">
                <div className="text-4xl mb-4">📦</div>
                <p className="text-gray-600 mb-4">Aucune commande pour le moment</p>
                <Link
                  href="/produits"
                  className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors font-semibold"
                >
                  Faire ma première commande
                </Link>
              </div>
            )}
          </motion.div>
        )}

        {activeTab === 'favorites' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <div className="text-4xl mb-4">❤️</div>
            <h3 className="text-xl font-semibold mb-2">Vos favoris</h3>
            <p className="text-gray-600 mb-6">
              Bientôt disponible ! Vous pourrez sauvegarder vos produits préférés.
            </p>
            <Link
              href="/produits"
              className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors font-semibold"
            >
              Découvrir nos produits
            </Link>
          </motion.div>
        )}

        {activeTab === 'settings' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white rounded-2xl shadow-lg p-6"
          >
            <h2 className="text-xl font-semibold mb-6">Paramètres du compte</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-900">Préférences</h3>
                
                <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                  <div>
                    <p className="font-semibold">Notifications SMS</p>
                    <p className="text-sm text-gray-600">Statut commandes et promotions</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:ring-4 peer-focus:ring-green-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                  <div>
                    <p className="font-semibold">Newsletter</p>
                    <p className="text-sm text-gray-600">Conseils et nouvelles recettes</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:ring-4 peer-focus:ring-green-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
                  </label>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-semibold text-gray-900">Informations personnelles</h3>
                
                <div className="p-4 border border-gray-200 rounded-lg">
                  <p className="font-semibold">Adresses enregistrées</p>
                  <p className="text-sm text-gray-600 mb-3">Gérer vos adresses de livraison</p>
                  <button className="text-green-600 hover:text-green-700 font-semibold text-sm">
                    + Ajouter une adresse
                  </button>
                </div>

                <div className="p-4 border border-gray-200 rounded-lg">
                  <p className="font-semibold">Moyens de paiement</p>
                  <p className="text-sm text-gray-600 mb-3">Wave, Orange Money, Espèces</p>
                  <button className="text-green-600 hover:text-green-700 font-semibold text-sm">
                    Modifier les préférences
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default UserDashboard;