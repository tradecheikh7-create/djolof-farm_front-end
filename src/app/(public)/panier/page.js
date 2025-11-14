// src/app/(public)/panier/page.js
'use client';

import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useState } from 'react';

export default function CartPage() {
  const { user } = useAuth();
  const router = useRouter();
  const { 
    cart, // ← Utilisez cart au lieu de cartItems
    removeFromCart, 
    updateQuantity, 
    getTotal, // ← Utilisez getTotal au lieu de getTotalPrice
    clearCart,
    getItemCount 
  } = useCart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  // Image placeholder en base64 pour éviter les erreurs
  const placeholderImage = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTUwIiBoZWlnaHQ9IjE1MCIgdmlld0JveD0iMCAwIDE1MCAxNTAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxNTAiIGhlaWdodD0iMTUwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik03NSA0MEM2OC4zNjA0IDQwIDYyIDQ2LjM2MDQgNjIgNTNDNjIgNTkuNjM5NiA2OC4zNjA0IDY2IDc1IDY2QzgxLjYzOTYgNjYgODggNTkuNjM5NiA4OCA1M0M4OCA0Ni4zNjA0IDgxLjYzOTYgNDAgNzUgNDBaIiBmaWxsPSIjOTlBQUJDIi8+CjxwYXRoIGQ9Ik00Ny41IDk0QzQ3LjUgOTMuMTcxNiA0OC4xNzE2IDkyLjUgNDkgOTIuNUgxMDFDMTAxLjgyOCA5Mi41IDEwMi41IDkzLjE3MTYgMTAyLjUgOTRDMTAyLjUgOTQuODI4NCAxMDEuODI4IDk1LjUgMTAxIDk1LjVIOUM0OC4xNzE2IDk1LjUgNDcuNSA5NC44Mjg0IDQ3LjUgOTRaIiBmaWxsPSIjOTlBQUJDIi8+Cjwvc3ZnPgo=';

  const handleImageError = (e) => {
    e.target.src = placeholderImage;
  };

const handleCheckout = async () => {
  if (!user) {
    router.push('/connexion');
    return;
  }

  // Rediriger vers la page de commande/paiement
  router.push('/commander');
};

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🔒</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Connexion requise</h1>
          <p className="text-gray-600 mb-6">Veuillez vous connecter pour accéder à votre panier.</p>
          <Link 
            href="/connexion"
            className="bg-green-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors"
          >
            Se connecter
          </Link>
        </div>
      </div>
    );
  }

  // CORRECTION : Utilisez cart.length au lieu de cartItems.length
  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20">
        <div className="max-w-4xl mx-auto px-4 py-16 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-8xl mb-6">🛒</div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Votre panier est vide</h1>
            <p className="text-gray-600 mb-8">Découvrez nos produits bio et remplissez votre panier !</p>
            <Link 
              href="/produits"
              className="bg-green-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-green-700 transition-colors inline-flex items-center gap-3"
            >
              <span>🌱</span>
              Découvrir nos produits
              <span>→</span>
            </Link>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* En-tête */}
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Mon Panier</h1>
            <div className="text-lg text-gray-600">
              {getItemCount()} article{getItemCount() > 1 ? 's' : ''}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Liste des articles */}
            <div className="lg:col-span-2 space-y-4">
              {/* CORRECTION : Utilisez cart.map au lieu de cartItems.map */}
              {cart.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200"
                >
                  <div className="flex gap-4">
                    {/* Image du produit */}
                    <div className="flex-shrink-0">
                      <img
                        src={item.image || placeholderImage}
                        alt={item.name}
                        className="w-20 h-20 object-cover rounded-xl"
                        onError={handleImageError}
                      />
                    </div>
                    
                    {/* Détails du produit */}
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 mb-1">{item.name}</h3>
                      <p className="text-green-600 font-bold text-lg mb-3">
                        {parseInt(item.price).toLocaleString()} FCFA
                      </p>
                      
                      {/* Contrôles quantité */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center text-gray-600 hover:bg-gray-200 transition-colors"
                          >
                            -
                          </button>
                          <span className="w-8 text-center font-semibold">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center text-gray-600 hover:bg-gray-200 transition-colors"
                          >
                            +
                          </button>
                        </div>
                        
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-red-600 hover:text-red-700 transition-colors"
                        >
                          🗑️ Supprimer
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Résumé de commande */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200 sticky top-24"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-4">Résumé de commande</h3>
                
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-gray-600">
                    <span>Sous-total</span>
                    {/* CORRECTION : Utilisez getTotal() au lieu de getTotalPrice() */}
                    <span>{parseInt(getTotal()).toLocaleString()} FCFA</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Livraison</span>
                    <span className="text-green-600">Gratuite</span>
                  </div>
                  <div className="border-t border-gray-200 pt-3">
                    <div className="flex justify-between text-lg font-bold text-gray-900">
                      <span>Total</span>
                      {/* CORRECTION : Utilisez getTotal() au lieu de getTotalPrice() */}
                      <span>{parseInt(getTotal()).toLocaleString()} FCFA</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleCheckout}
                  disabled={isCheckingOut}
                  className="w-full bg-green-600 text-white py-4 rounded-xl font-semibold hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                >
                  {isCheckingOut ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Traitement...
                    </>
                  ) : (
                    <>
                      <span>💰</span>
                      Procéder au paiement
                    </>
                  )}
                </button>

                <button
                  onClick={clearCart}
                  className="w-full mt-3 border border-gray-300 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-colors"
                >
                  Vider le panier
                </button>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}