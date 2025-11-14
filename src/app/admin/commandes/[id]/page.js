'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ordersAPI } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';

export default function AdminOrderDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    // Vérifier si l'utilisateur est admin
    if (user && user.role !== 'admin') {
      router.push('/');
      return;
    }

    const fetchOrder = async () => {
      try {
        setLoading(true);
        const response = await ordersAPI.getById(params.id);
        setOrder(response.data.data);
      } catch (err) {
        console.error('Erreur:', err);
        setError('Commande non trouvée');
      } finally {
        setLoading(false);
      }
    };

    if (params.id) {
      fetchOrder();
    }
  }, [params.id, user, router]);

  // CORRECTION : Utiliser updateStatus comme défini dans api.js
  const updateOrderStatus = async (newStatus) => {
    try {
      setUpdating(true);
      // CORRECTION ICI : ordersAPI.updateStatus au lieu de ordersAPI.update
      await ordersAPI.updateStatus(params.id, newStatus);
      // Recharger les données
      const response = await ordersAPI.getById(params.id);
      setOrder(response.data.data);
    } catch (err) {
      console.error('Erreur mise à jour:', err);
      setError('Erreur lors de la mise à jour');
    } finally {
      setUpdating(false);
    }
  };

  // ... le reste de votre code reste inchangé ...
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">
            {error || 'Commande non trouvée'}
          </h1>
          <Link href="/admin/commandes" className="text-green-600 hover:underline">
            Retour aux commandes
          </Link>
        </div>
      </div>
    );
  }

  // Fonction utilitaire pour formater le statut
  const getStatusBadge = (status) => {
    const statusConfig = {
      pending: { label: 'En attente', color: 'bg-yellow-100 text-yellow-800' },
      confirmed: { label: 'Confirmée', color: 'bg-blue-100 text-blue-800' },
      processing: { label: 'En traitement', color: 'bg-orange-100 text-orange-800' },
      shipped: { label: 'Expédiée', color: 'bg-purple-100 text-purple-800' },
      delivered: { label: 'Livrée', color: 'bg-green-100 text-green-800' },
      cancelled: { label: 'Annulée', color: 'bg-red-100 text-red-800' }
    };
    
    const config = statusConfig[status] || statusConfig.pending;
    return (
      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${config.color}`}>
        {config.label}
    </span>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Admin */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center gap-4">
              <Link 
                href="/admin/commandes"
                className="text-gray-600 hover:text-gray-900"
              >
                ← Retour aux commandes
              </Link>
              <h1 className="text-3xl font-bold">
                Commande #{order.id ? order.id.slice(0, 8).toUpperCase() : 'N/A'}
              </h1>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <p className="text-red-600">{error}</p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Colonne principale */}
          <div className="lg:col-span-2 space-y-6">
            {/* Informations de la commande */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold mb-4">Informations de la commande</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Statut de la commande</h3>
                  <div className="flex items-center gap-3">
                    {getStatusBadge(order.order_status)}
                    {updating ? (
                      <div className="w-4 h-4 border-2 border-green-600 border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                      <select
                        value={order.order_status}
                        onChange={(e) => updateOrderStatus(e.target.value)}
                        className="border rounded-lg px-3 py-1 text-sm"
                        disabled={updating}
                      >
                        <option value="pending">En attente</option>
                        <option value="confirmed">Confirmée</option>
                        <option value="processing">En traitement</option>
                        <option value="shipped">Expédiée</option>
                        <option value="delivered">Livrée</option>
                        <option value="cancelled">Annulée</option>
                      </select>
                    )}
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Date de commande</h3>
                  <p>{new Date(order.created_at).toLocaleDateString('fr-FR', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}</p>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Méthode de livraison</h3>
                  <p className="capitalize">
                    {order.delivery_method === 'delivery' ? 'Livraison à domicile' : 'Retrait à la ferme'}
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Mode de paiement</h3>
                  <p className="capitalize">
                    {order.payment_method === 'cash' && 'Paiement à la livraison'}
                    {order.payment_method === 'wave' && 'Wave'}
                    {order.payment_method === 'orange_money' && 'Orange Money'}
                  </p>
                  <p className="text-sm text-gray-600 mt-1">
                    Statut: {order.payment_status === 'pending' ? 'En attente' : 'Payé'}
                  </p>
                </div>
              </div>
            </div>

            {/* Articles commandés */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold mb-4">Articles commandés</h2>
              
              <div className="space-y-4">
                {order.items && order.items.map((item, index) => (
                  <div key={index} className="flex justify-between items-center py-3 border-b last:border-b-0">
                    <div className="flex-1">
                      <p className="font-semibold">{item.product_name}</p>
                      <p className="text-sm text-gray-600">
                        Quantité: {item.quantity} × {item.product_price} FCFA
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">
                        {(item.product_price * item.quantity).toLocaleString()} FCFA
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Sous-total</span>
                  <span className="font-semibold">
                    {order.subtotal ? order.subtotal.toLocaleString() : '0'} FCFA
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Frais de livraison</span>
                  <span className="font-semibold">
                    {order.delivery_fee ? order.delivery_fee.toLocaleString() : '0'} FCFA
                  </span>
                </div>
                <div className="flex justify-between text-lg font-bold pt-2 border-t">
                  <span>Total</span>
                  <span className="text-green-600">
                    {order.total_amount ? order.total_amount.toLocaleString() : '0'} FCFA
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Colonne latérale */}
          <div className="space-y-6">
            {/* Informations client */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold mb-4">Informations client</h2>
              
              <div className="space-y-3">
                <div>
                  <p className="font-semibold text-gray-900">Nom</p>
                  <p>{order.customer_name}</p>
                </div>
                
                <div>
                  <p className="font-semibold text-gray-900">Téléphone</p>
                  <p>{order.customer_phone}</p>
                </div>
                
                {order.customer_email && (
                  <div>
                    <p className="font-semibold text-gray-900">Email</p>
                    <p>{order.customer_email}</p>
                  </div>
                )}
                
                {order.delivery_address && (
                  <div>
                    <p className="font-semibold text-gray-900">Adresse de livraison</p>
                    <p className="text-sm">{order.delivery_address}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Actions rapides */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold mb-4">Actions</h2>
              
              <div className="space-y-3">
                <button
                  onClick={() => updateOrderStatus('confirmed')}
                  disabled={updating || order.order_status === 'confirmed'}
                  className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Confirmer la commande
                </button>
                
                <button
                  onClick={() => updateOrderStatus('processing')}
                  disabled={updating || order.order_status === 'processing'}
                  className="w-full bg-orange-600 text-white py-2 px-4 rounded-lg hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Marquer en traitement
                </button>
                
                <button
                  onClick={() => updateOrderStatus('delivered')}
                  disabled={updating || order.order_status === 'delivered'}
                  className="w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Marquer comme livrée
                </button>
                
                <button
                  onClick={() => updateOrderStatus('cancelled')}
                  disabled={updating || order.order_status === 'cancelled'}
                  className="w-full bg-red-600 text-white py-2 px-4 rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Annuler la commande
                </button>
              </div>
            </div>

            {/* Informations supplémentaires */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold mb-4">Détails techniques</h2>
              
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">ID Commande:</span>
                  <span className="font-mono">{order.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Créée le:</span>
                  <span>{new Date(order.created_at).toLocaleDateString('fr-FR')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Modifiée le:</span>
                  <span>{new Date(order.updated_at).toLocaleDateString('fr-FR')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}