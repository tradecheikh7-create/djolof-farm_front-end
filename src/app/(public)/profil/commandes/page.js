'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import { ordersAPI } from '@/lib/api';

export default function OrdersHistoryPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    if (!user) {
      router.push('/connexion');
      return;
    }

    fetchOrders();
  }, [user, router]);

  const fetchOrders = async () => {
    try {
      const response = await ordersAPI.getAll();
      setOrders(response.data.data);
    } catch (error) {
      console.error('Erreur:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredOrders = filter === 'all' 
    ? orders 
    : orders.filter(o => o.order_status === filter);

  const getStatusBadge = (status) => {
    const styles = {
      pending: 'bg-yellow-100 text-yellow-800 border border-yellow-200',
      confirmed: 'bg-blue-100 text-blue-800 border border-blue-200',
      preparing: 'bg-purple-100 text-purple-800 border border-purple-200',
      ready: 'bg-green-100 text-green-800 border border-green-200',
      completed: 'bg-gray-100 text-gray-800 border border-gray-200',
      cancelled: 'bg-red-100 text-red-800 border border-red-200'
    };

    const labels = {
      pending: '⏳ En attente',
      confirmed: '✅ Confirmée',
      preparing: '👨‍🍳 En préparation',
      ready: '📦 Prête',
      completed: '🚚 Livrée',
      cancelled: '❌ Annulée'
    };

    return (
      <span className={`px-4 py-2 rounded-full text-sm font-semibold ${styles[status]}`}>
        {labels[status]}
      </span>
    );
  };

  const getStatusIcon = (status) => {
    const icons = {
      pending: '⏳',
      confirmed: '✅',
      preparing: '👨‍🍳',
      ready: '📦',
      completed: '🚚',
      cancelled: '❌'
    };
    return icons[status] || '📋';
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* En-tête */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-6">
            <Link 
              href="/profil" 
              className="flex items-center gap-2 text-green-600 hover:text-green-700 font-semibold transition-colors"
            >
              <span>←</span>
              Retour au profil
            </Link>
          </div>
          
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Mes Commandes</h1>
                <p className="text-gray-600">
                  Retrouvez l'historique complet de toutes vos commandes
                </p>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm text-gray-500">
                  {filteredOrders.length} commande{filteredOrders.length > 1 ? 's' : ''}
                </span>
                <Link 
                  href="/produits"
                  className="bg-green-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors"
                >
                  Nouvelle commande
                </Link>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Filtres */}
        <motion.div
          className="bg-white rounded-2xl shadow-lg p-6 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Filtrer par statut</h3>
          <div className="flex flex-wrap gap-3">
            {[
              { id: 'all', label: 'Toutes', count: orders.length, color: 'gray' },
              { id: 'pending', label: 'En attente', count: orders.filter(o => o.order_status === 'pending').length, color: 'yellow' },
              { id: 'confirmed', label: 'Confirmées', count: orders.filter(o => o.order_status === 'confirmed').length, color: 'blue' },
              { id: 'preparing', label: 'En préparation', count: orders.filter(o => o.order_status === 'preparing').length, color: 'purple' },
              { id: 'ready', label: 'Prêtes', count: orders.filter(o => o.order_status === 'ready').length, color: 'green' },
              { id: 'completed', label: 'Livrées', count: orders.filter(o => o.order_status === 'completed').length, color: 'gray' },
              { id: 'cancelled', label: 'Annulées', count: orders.filter(o => o.order_status === 'cancelled').length, color: 'red' }
            ].map((filterOption) => (
              <button
                key={filterOption.id}
                onClick={() => setFilter(filterOption.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-200 ${
                  filter === filterOption.id
                    ? `bg-${filterOption.color}-600 text-white shadow-lg`
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <span>{getStatusIcon(filterOption.id)}</span>
                <span className="font-medium">{filterOption.label}</span>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  filter === filterOption.id ? 'bg-white/20' : 'bg-gray-200'
                }`}>
                  {filterOption.count}
                </span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Liste des commandes */}
        {loading ? (
          <motion.div
            className="text-center py-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <motion.div
              className="inline-block w-16 h-16 border-4 border-green-600 border-t-transparent rounded-full mb-4"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            />
            <p className="text-gray-600">Chargement de vos commandes...</p>
          </motion.div>
        ) : filteredOrders.length === 0 ? (
          <motion.div
            className="bg-white rounded-2xl shadow-lg p-12 text-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-6xl mb-4">📦</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Aucune commande</h3>
            <p className="text-gray-600 mb-6">
              {filter === 'all' 
                ? "Vous n'avez pas encore passé de commande."
                : `Aucune commande avec le statut "${filter}".`
              }
            </p>
            <Link 
              href="/produits"
              className="bg-green-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors inline-flex items-center gap-2"
            >
              <span>Découvrir nos produits</span>
              <span>→</span>
            </Link>
          </motion.div>
        ) : (
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {filteredOrders.map((order, index) => (
              <motion.div
                key={order.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                {/* En-tête de la commande */}
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 border-b border-gray-100">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-green-600 rounded-xl flex items-center justify-center text-white font-bold text-lg">
                        #{order.id.slice(0, 6).toUpperCase()}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">
                          Commande {order.id.slice(0, 8).toUpperCase()}
                        </h3>
                        <p className="text-gray-600">
                          {new Date(order.created_at).toLocaleDateString('fr-FR', {
                            weekday: 'long',
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </p>
                      </div>
                    </div>
                    {getStatusBadge(order.order_status)}
                  </div>
                </div>

                {/* Détails de la commande */}
                <div className="p-6">
                  {/* Articles */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-4">Articles commandés</h4>
                    <div className="space-y-3">
                      {order.items?.map((item, index) => (
                        <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                              <span className="text-sm">📦</span>
                            </div>
                            <div>
                              <p className="font-medium text-gray-900">{item.product_name}</p>
                              <p className="text-sm text-gray-500">Quantité: {item.quantity}</p>
                            </div>
                          </div>
                          <span className="font-semibold text-green-600">
                            {item.subtotal?.toLocaleString()} FCFA
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Informations de livraison et paiement */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div className="bg-gray-50 rounded-xl p-4">
                      <h5 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                        <span>🚚</span>
                        Livraison
                      </h5>
                      <p className="text-gray-600">
                        {order.delivery_method === 'delivery' ? 'À domicile' : 'Retrait en point de vente'}
                      </p>
                    </div>
                    <div className="bg-gray-50 rounded-xl p-4">
                      <h5 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                        <span>💳</span>
                        Paiement
                      </h5>
                      <p className="text-gray-600">
                        {order.payment_method === 'cash' ? 'Espèces' :
                         order.payment_method === 'wave' ? 'Wave' : 
                         order.payment_method === 'orange_money' ? 'Orange Money' : 'Carte'}
                      </p>
                    </div>
                  </div>

                  {/* Total et actions */}
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pt-6 border-t border-gray-200">
                    <div className="text-right lg:text-left">
                      <p className="text-sm text-gray-600">Total de la commande</p>
                      <p className="text-3xl font-bold text-green-600">
                        {order.total_amount?.toLocaleString()} FCFA
                      </p>
                    </div>
                    <div className="flex gap-3">
                      <Link
                        href={`/commande/confirmation/${order.id}`}
                        className="bg-green-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors flex items-center gap-2"
                      >
                        <span>📋</span>
                        Voir les détails
                      </Link>
                      {order.order_status === 'pending' && (
                        <button className="border-2 border-red-600 text-red-600 px-6 py-3 rounded-xl font-semibold hover:bg-red-50 transition-colors">
                          Annuler
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}