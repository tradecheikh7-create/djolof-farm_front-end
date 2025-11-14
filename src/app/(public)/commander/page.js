'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { ordersAPI } from '@/lib/api';
import Header from '@/components/Header';
import DeliveryScheduler from '@/components/DeliveryScheduler';

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, getTotal, clearCart } = useCart();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showScheduler, setShowScheduler] = useState(false);
  const [deliveryReservation, setDeliveryReservation] = useState(null);

  const [formData, setFormData] = useState({
    customer_name: user ? `${user.first_name} ${user.last_name}` : '',
    customer_email: user?.email || '',
    customer_phone: user?.phone || '',
    delivery_address: '',
    delivery_method: 'delivery',
    payment_method: 'cash'
  });

  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        customer_name: `${user.first_name} ${user.last_name}`,
        customer_email: user.email,
        customer_phone: user.phone || ''
      }));
    }

    // Charger une réservation existante depuis le localStorage
    const savedReservation = localStorage.getItem('deliveryReservation');
    if (savedReservation) {
      setDeliveryReservation(JSON.parse(savedReservation));
    }
  }, [user]);

  // Calcul des frais de livraison
  const deliveryFee = deliveryReservation ? deliveryReservation.fee : 
                     formData.delivery_method === 'delivery' ? 1000 : 0;
  
  const total = getTotal() + deliveryFee;

  const handleConfirmReservation = (reservation) => {
    setDeliveryReservation(reservation);
    setShowScheduler(false);
    
    // Sauvegarder dans le localStorage
    localStorage.setItem('deliveryReservation', JSON.stringify(reservation));
    
    // Mettre à jour l'adresse automatiquement pour livraison à domicile
    if (reservation.type === 'home' && reservation.address) {
      setFormData(prev => ({
        ...prev,
        delivery_address: reservation.address
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Validation pour livraison à domicile
    if (formData.delivery_method === 'delivery' && !deliveryReservation) {
      setError('Veuillez choisir une date et horaire de livraison');
      setLoading(false);
      return;
    }

    try {
      // Préparer les données pour l'API existante
      const orderData = {
        ...formData,
        // Inclure les informations de réservation dans delivery_address pour compatibilité
        delivery_address: formData.delivery_method === 'delivery' && deliveryReservation 
          ? `${formData.delivery_address} | Livraison: ${deliveryReservation.date} ${deliveryReservation.time}`
          : formData.delivery_address,
        items: cart.map(item => ({
          product_id: item.id,
          product_name: item.name,
          product_price: parseFloat(item.price),
          quantity: item.quantity
        }))
      };

      const response = await ordersAPI.create(orderData);
      const orderId = response.data.data.id;

      // Nettoyer après commande réussie
      clearCart();
      localStorage.removeItem('deliveryReservation');
      
      // Rediriger vers la page de confirmation existante
      router.push(`/commander/confirmation/${orderId}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors de la commande');
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="container mx-auto px-4 py-12 text-center">
          <h1 className="text-3xl font-bold mb-4">Votre panier est vide</h1>
          <p className="text-gray-600 mb-8">Ajoutez des produits avant de passer commande</p>
          <Link 
            href="/produits" 
            className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition-colors"
          >
            Découvrir nos produits
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header /> 

      <div className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-8">Finaliser ma commande</h1>

        {!user && (
          <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg mb-6">
            <p className="text-blue-800">
              Vous n'êtes pas connecté.{' '}
              <Link href="/connexion" className="underline font-semibold">
                Se connecter
              </Link>{' '}
              pour un paiement plus rapide.
            </p>
          </div>
        )}

        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-lg mb-6">
            {error}
          </div>
        )}

        <div className="grid md:grid-cols-3 gap-8">
          {/* Formulaire */}
          <div className="md:col-span-2">
            <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow space-y-6">
              {/* Informations de contact (inchangé) */}
              <div>
                <h2 className="text-xl font-bold mb-4">Informations de contact</h2>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Nom complet *</label>
                    <input
                      type="text"
                      value={formData.customer_name}
                      onChange={(e) => setFormData({ ...formData, customer_name: e.target.value })}
                      className="w-full border rounded-lg px-4 py-2 focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-colors"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">Téléphone *</label>
                    <input
                      type="tel"
                      value={formData.customer_phone}
                      onChange={(e) => setFormData({ ...formData, customer_phone: e.target.value })}
                      className="w-full border rounded-lg px-4 py-2 focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-colors"
                      required
                      placeholder="+221 XX XXX XX XX"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label className="block text-sm font-semibold mb-2">Email</label>
                  <input
                    type="email"
                    value={formData.customer_email}
                    onChange={(e) => setFormData({ ...formData, customer_email: e.target.value })}
                    className="w-full border rounded-lg px-4 py-2 focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-colors"
                    placeholder="votre@email.com"
                  />
                </div>
              </div>

              {/* Section Livraison avec réservation */}
              <div>
                <h2 className="text-xl font-bold mb-4">Livraison</h2>
                
                <div className="space-y-3 mb-4">
                  <label className="flex items-center p-4 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                    <input
                      type="radio"
                      name="delivery_method"
                      value="delivery"
                      checked={formData.delivery_method === 'delivery'}
                      onChange={(e) => setFormData({ ...formData, delivery_method: e.target.value })}
                      className="mr-3 text-green-600 focus:ring-green-500"
                    />
                    <div className="flex-1">
                      <p className="font-semibold">Livraison à domicile</p>
                      <p className="text-sm text-gray-600">Frais variables - Choisissez date/horaire</p>
                    </div>
                  </label>

                  <label className="flex items-center p-4 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                    <input
                      type="radio"
                      name="delivery_method"
                      value="pickup"
                      checked={formData.delivery_method === 'pickup'}
                      onChange={(e) => setFormData({ ...formData, delivery_method: e.target.value })}
                      className="mr-3 text-green-600 focus:ring-green-500"
                    />
                    <div className="flex-1">
                      <p className="font-semibold">Retrait en point relais</p>
                      <p className="text-sm text-gray-600">Gratuit - Choisissez point de retrait</p>
                    </div>
                  </label>
                </div>

                {/* Réservation pour livraison à domicile */}
                {formData.delivery_method === 'delivery' && (
                  <div className="mb-4">
                    <label className="block text-sm font-semibold mb-3">Planifier la livraison *</label>
                    
                    {deliveryReservation ? (
                      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="font-semibold text-green-800">✅ Livraison Réservée</h3>
                            <p className="text-green-700 text-sm">
                              {new Date(deliveryReservation.date).toLocaleDateString('fr-FR', { 
                                weekday: 'long', 
                                day: 'numeric', 
                                month: 'long' 
                              })} • {deliveryReservation.time.replace('-', 'h00 - ')}h00
                            </p>
                            {deliveryReservation.instructions && (
                              <p className="text-green-600 text-sm mt-1">
                                📝 {deliveryReservation.instructions}
                              </p>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => setShowScheduler(true)}
                            className="text-green-600 hover:text-green-800 text-sm font-semibold bg-white px-3 py-1 rounded-lg border border-green-200"
                          >
                            Modifier
                          </button>
                        </div>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setShowScheduler(true)}
                        className="w-full bg-green-600 text-white py-4 px-6 rounded-xl font-semibold hover:bg-green-700 transition-colors text-lg flex items-center justify-center gap-3 border-2 border-dashed border-green-500"
                      >
                        <span>📅</span>
                        Choisir date et horaire de livraison
                        <span>→</span>
                      </button>
                    )}
                  </div>
                )}

                {/* Réservation pour retrait point relais */}
                {formData.delivery_method === 'pickup' && (
                  <div className="mb-4">
                    <label className="block text-sm font-semibold mb-3">Point de retrait *</label>
                    
                    {deliveryReservation ? (
                      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="font-semibold text-blue-800">✅ Retrait Réservé</h3>
                            <p className="text-blue-700 text-sm">
                              {deliveryReservation.pickupPoint?.name}
                            </p>
                            <p className="text-blue-600 text-sm">
                              {deliveryReservation.pickupPoint?.address}
                            </p>
                            <p className="text-blue-500 text-sm">
                              {deliveryReservation.pickupPoint?.hours}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => setShowScheduler(true)}
                            className="text-blue-600 hover:text-blue-800 text-sm font-semibold bg-white px-3 py-1 rounded-lg border border-blue-200"
                          >
                            Modifier
                          </button>
                        </div>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setShowScheduler(true)}
                        className="w-full bg-blue-600 text-white py-4 px-6 rounded-xl font-semibold hover:bg-blue-700 transition-colors text-lg flex items-center justify-center gap-3 border-2 border-dashed border-blue-500"
                      >
                        <span>🏪</span>
                        Choisir un point de retrait
                        <span>→</span>
                      </button>
                    )}
                  </div>
                )}

                {/* Adresse de livraison (uniquement si pas de réservation) */}
                {formData.delivery_method === 'delivery' && !deliveryReservation && (
                  <div>
                    <label className="block text-sm font-semibold mb-2">Adresse de livraison *</label>
                    <textarea
                      value={formData.delivery_address}
                      onChange={(e) => setFormData({ ...formData, delivery_address: e.target.value })}
                      className="w-full border rounded-lg px-4 py-2 focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-colors"
                      rows="3"
                      required
                      placeholder="Quartier, rue, indication précise..."
                    ></textarea>
                  </div>
                )}
              </div>

              {/* Mode de paiement (inchangé) */}
              <div>
                <h2 className="text-xl font-bold mb-4">Mode de paiement</h2>
                
                <div className="space-y-3">
                  <label className="flex items-center p-4 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                    <input
                      type="radio"
                      name="payment_method"
                      value="cash"
                      checked={formData.payment_method === 'cash'}
                      onChange={(e) => setFormData({ ...formData, payment_method: e.target.value })}
                      className="mr-3 text-green-600 focus:ring-green-500"
                    />
                    <div>
                      <p className="font-semibold">Paiement à la livraison</p>
                      <p className="text-sm text-gray-600">En espèces</p>
                    </div>
                  </label>

                  <label className="flex items-center p-4 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                    <input
                      type="radio"
                      name="payment_method"
                      value="wave"
                      checked={formData.payment_method === 'wave'}
                      onChange={(e) => setFormData({ ...formData, payment_method: e.target.value })}
                      className="mr-3 text-green-600 focus:ring-green-500"
                    />
                    <div>
                      <p className="font-semibold">Wave</p>
                      <p className="text-sm text-gray-600">Paiement mobile sécurisé</p>
                    </div>
                  </label>

                  <label className="flex items-center p-4 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                    <input
                      type="radio"
                      name="payment_method"
                      value="orange_money"
                      checked={formData.payment_method === 'orange_money'}
                      onChange={(e) => setFormData({ ...formData, payment_method: e.target.value })}
                      className="mr-3 text-green-600 focus:ring-green-500"
                    />
                    <div>
                      <p className="font-semibold">Orange Money</p>
                      <p className="text-sm text-gray-600">Paiement mobile sécurisé</p>
                    </div>
                  </label>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading || (formData.delivery_method === 'delivery' && !deliveryReservation)}
                className="w-full bg-green-600 text-white py-4 rounded-xl font-semibold hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors text-lg flex items-center justify-center gap-3"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Traitement en cours...
                  </>
                ) : (
                  <>
                    <span>✅</span>
                    Confirmer la commande
                    <span>• {total.toLocaleString()} FCFA</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Résumé de commande */}
          <div>
            <div className="bg-white p-6 rounded-lg shadow sticky top-4">
              <h2 className="text-xl font-bold mb-4">Récapitulatif</h2>
              
              <div className="space-y-3 mb-4 max-h-60 overflow-y-auto">
                {cart.map(item => (
                  <div key={item.id} className="flex justify-between text-sm border-b border-gray-100 pb-2">
                    <div>
                      <span className="font-medium">{item.name}</span>
                      <span className="text-gray-500 ml-2">× {item.quantity}</span>
                    </div>
                    <span className="font-semibold">{(item.price * item.quantity).toLocaleString()} FCFA</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-200 pt-4 space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Sous-total</span>
                  <span className="font-semibold">{getTotal().toLocaleString()} FCFA</span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-gray-600">
                    {formData.delivery_method === 'delivery' ? 'Livraison' : 'Retrait'}
                  </span>
                  <span className={`font-semibold ${deliveryFee === 0 ? 'text-green-600' : 'text-gray-900'}`}>
                    {deliveryFee === 0 ? 'GRATUIT' : `${deliveryFee.toLocaleString()} FCFA`}
                  </span>
                </div>

                {deliveryReservation && (
                  <div className="bg-green-50 rounded-lg p-3 border border-green-200">
                    <div className="text-sm text-green-800">
                      <div className="font-semibold">📅 {formData.delivery_method === 'delivery' ? 'Livraison' : 'Retrait'} programmé(e)</div>
                      <div className="text-xs mt-1">
                        {new Date(deliveryReservation.date).toLocaleDateString('fr-FR', { 
                          weekday: 'short', 
                          day: 'numeric', 
                          month: 'short' 
                        })} • {deliveryReservation.time.replace('-', 'h - ')}h
                      </div>
                    </div>
                  </div>
                )}

                <div className="border-t border-gray-200 pt-3 flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span className="text-green-600">{total.toLocaleString()} FCFA</span>
                </div>
              </div>

              {/* Info livraison gratuite */}
              {getTotal() < 10000 && formData.delivery_method === 'delivery' && (
                <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <p className="text-sm text-yellow-800 text-center">
                    🎉 Livraison offerte à partir de 10.000 FCFA d'achat
                  </p>
                  <p className="text-xs text-yellow-600 text-center mt-1">
                    Plus que {(10000 - getTotal()).toLocaleString()} FCFA
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Modal de réservation */}
      <DeliveryScheduler
        isOpen={showScheduler}
        onClose={() => setShowScheduler(false)}
        onConfirm={handleConfirmReservation}
      />
    </div>
  );
}