'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ordersAPI } from '@/lib/api';
import Header from '@/components/Header';

export default function OrderConfirmationPage() {
  const params = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const response = await ordersAPI.getById(params.id);
        setOrder(response.data.data);
      } catch (error) {
        console.error('Erreur:', error);
      } finally {
        setLoading(false);
      }
    };

    if (params.id) {
      fetchOrder();
    }
  }, [params.id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Commande non trouvée</h1>
          <Link href="/" className="text-green-600 hover:underline">
            Retour à l'accueil
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header /> 

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          {/* Message de succès */}
          <div className="bg-green-50 border-2 border-green-500 rounded-lg p-8 text-center mb-8">
            <div className="text-green-600 text-6xl mb-4">✓</div>
            <h1 className="text-3xl font-bold text-green-800 mb-2">
              Commande confirmée !
            </h1>
            <p className="text-green-700">
              Merci pour votre commande. Nous allons la traiter rapidement.
            </p>
          </div>

          {/* Détails de la commande */}
          <div className="bg-white rounded-lg shadow p-6 mb-6">
            <h2 className="text-xl font-bold mb-4">Détails de la commande</h2>
            
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Numéro de commande</span>
                <span className="font-mono font-semibold">{order.id.slice(0, 8).toUpperCase()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Date</span>
                <span>{new Date(order.created_at).toLocaleDateString('fr-FR')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Statut</span>
                <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-semibold">
                  {order.order_status === 'pending' ? 'En attente' : order.order_status}
                </span>
              </div>
            </div>
          </div>

          {/* Informations client */}
          <div className="bg-white rounded-lg shadow p-6 mb-6">
            <h2 className="text-xl font-bold mb-4">Informations de livraison</h2>
            
            <div className="space-y-2 text-sm">
              <p><span className="font-semibold">Nom:</span> {order.customer_name}</p>
              <p><span className="font-semibold">Téléphone:</span> {order.customer_phone}</p>
              {order.customer_email && (
                <p><span className="font-semibold">Email:</span> {order.customer_email}</p>
              )}
              {order.delivery_address && (
                <p><span className="font-semibold">Adresse:</span> {order.delivery_address}</p>
              )}
            </div>
          </div>

          {/* Articles commandés */}
          <div className="bg-white rounded-lg shadow p-6 mb-6">
            <h2 className="text-xl font-bold mb-4">Articles commandés</h2>
            
            <div className="space-y-3">
              {order.items.map((item, index) => (
                <div key={index} className="flex justify-between items-center py-2 border-b last:border-b-0">
                  <div className="flex-1">
                    <p className="font-semibold">{item.product_name}</p>
                    <p className="text-sm text-gray-600">Quantité: {item.quantity}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{item.subtotal.toLocaleString()} FCFA</p>
                    <p className="text-xs text-gray-600">{item.product_price} FCFA × {item.quantity}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 pt-4 border-t space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">Sous-total</span>
                <span className="font-semibold">{order.subtotal.toLocaleString()} FCFA</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Livraison</span>
                <span className="font-semibold">{order.delivery_fee.toLocaleString()} FCFA</span>
              </div>
              <div className="flex justify-between text-lg font-bold pt-2 border-t">
                <span>Total</span>
                <span className="text-green-600">{order.total_amount.toLocaleString()} FCFA</span>
              </div>
            </div>
          </div>

          {/* Mode de paiement */}
          <div className="bg-white rounded-lg shadow p-6 mb-6">
            <h2 className="text-xl font-bold mb-4">Paiement</h2>
            
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold">
                  {order.payment_method === 'cash' && 'Paiement à la livraison'}
                  {order.payment_method === 'wave' && 'Wave'}
                  {order.payment_method === 'orange_money' && 'Orange Money'}
                </p>
                <p className="text-sm text-gray-600">
                  Statut: {order.payment_status === 'pending' ? 'En attente' : order.payment_status}
                </p>
              </div>
              {order.payment_status === 'pending' && order.payment_method !== 'cash' && (
                <span className="px-4 py-2 bg-orange-100 text-orange-800 rounded-full text-sm font-semibold">
                  En attente de paiement
                </span>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-4">
            <Link 
              href="/"
              className="flex-1 bg-green-600 text-white text-center py-3 rounded-lg font-semibold hover:bg-green-700"
            >
              Retour à l'accueil
            </Link>
            <Link 
              href="/produits"
              className="flex-1 bg-white border-2 border-green-600 text-green-600 text-center py-3 rounded-lg font-semibold hover:bg-green-50"
            >
              Continuer mes achats
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}