'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function NewsletterPage() {
  const [formData, setFormData] = useState({
    email: '',
    interests: [],
    frequency: 'weekly'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);

  const interests = [
    { id: 'innovation', label: 'Innovation Agricole', icon: '🚀' },
    { id: 'nutrition', label: 'Conseils Nutrition', icon: '🥗' },
    { id: 'recettes', label: 'Nouvelles Recettes', icon: '👩‍🍳' },
    { id: 'durabilite', label: 'Développement Durable', icon: '🌍' },
    { id: 'promotions', label: 'Promotions Exclusives', icon: '💰' },
    { id: 'evenements', label: 'Événements Ferme', icon: '🎪' }
  ];

  const handleInterestToggle = (interestId) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interestId)
        ? prev.interests.filter(id => id !== interestId)
        : [...prev.interests, interestId]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulation d'envoi
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubscribed(true);
    setIsSubmitting(false);
    
    // Réinitialiser le formulaire
    setFormData({
      email: '',
      interests: [],
      frequency: 'weekly'
    });
  };

  if (isSubscribed) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20">
        <div className="max-w-2xl mx-auto px-4 py-16">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-green-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-4xl">🎉</span>
            </div>
            
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Félicitations !
            </h1>
            
            <p className="text-xl text-gray-600 mb-8">
              Vous êtes maintenant abonné à la newsletter Djolof Farm
            </p>

            <div className="bg-white rounded-2xl p-6 shadow-lg mb-8">
              <h3 className="font-semibold text-gray-900 mb-4">Ce qui vous attend :</h3>
              <ul className="space-y-3 text-left">
                <li className="flex items-center gap-3">
                  <span className="text-green-600">✓</span>
                  <span>Nos derniers articles sur l'agriculture innovante</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-green-600">✓</span>
                  <span>Des conseils nutritionnels exclusifs</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-green-600">✓</span>
                  <span>Les promotions réservées aux abonnés</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-green-600">✓</span>
                  <span>Les recettes de saison</span>
                </li>
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/blog"
                className="bg-green-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-green-700 transition-colors"
              >
                Découvrir le blog
              </Link>
              <Link 
                href="/produits"
                className="border border-green-600 text-green-600 px-8 py-4 rounded-xl font-semibold hover:bg-green-50 transition-colors"
              >
                Voir nos produits
              </Link>
            </div>

            <p className="text-gray-500 mt-8 text-sm">
              Vous recevrez votre première newsletter dans les 24h. 
              <br />Vous pouvez vous désabonner à tout moment.
            </p>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-600 via-green-700 to-emerald-800 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.h1 
            className="text-4xl md:text-5xl font-bold mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Restez Connecté
          </motion.h1>
          <motion.p 
            className="text-xl md:text-2xl mb-8 text-green-100"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Recevez l'actualité de la ferme, des conseils exclusifs et nos meilleures offres
          </motion.p>
        </div>
      </section>

      {/* Formulaire */}
      <section className="py-16">
        <div className="max-w-2xl mx-auto px-4">
          <motion.div
            className="bg-white rounded-3xl shadow-xl p-8 md:p-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center text-2xl text-green-600 mx-auto mb-4">
                ✉️
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Abonnez-vous à notre newsletter
              </h2>
              <p className="text-gray-600">
                Choisissez vos centres d'intérêt et recevez du contenu personnalisé
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Votre adresse email *
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  placeholder="votre@email.com"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all duration-200"
                />
              </div>

              {/* Centres d'intérêt */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-4">
                  Quels sujets vous intéressent ?
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {interests.map((interest) => (
                    <button
                      key={interest.id}
                      type="button"
                      onClick={() => handleInterestToggle(interest.id)}
                      className={`p-4 rounded-xl border-2 transition-all duration-200 text-left ${
                        formData.interests.includes(interest.id)
                          ? 'border-green-500 bg-green-50 text-green-700'
                          : 'border-gray-200 hover:border-green-300 hover:bg-green-25'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-xl">{interest.icon}</span>
                        <span className="font-medium">{interest.label}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Fréquence */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Fréquence d'envoi
                </label>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { value: 'weekly', label: 'Hebdomadaire', desc: 'Une fois par semaine' },
                    { value: 'monthly', label: 'Mensuelle', desc: 'Une fois par mois' }
                  ].map((option) => (
                    <label
                      key={option.value}
                      className={`p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                        formData.frequency === option.value
                          ? 'border-green-500 bg-green-50'
                          : 'border-gray-200 hover:border-green-300'
                      }`}
                    >
                      <input
                        type="radio"
                        name="frequency"
                        value={option.value}
                        checked={formData.frequency === option.value}
                        onChange={(e) => setFormData({ ...formData, frequency: e.target.value })}
                        className="sr-only"
                      />
                      <div>
                        <div className="font-semibold text-gray-900">{option.label}</div>
                        <div className="text-sm text-gray-600 mt-1">{option.desc}</div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Avantages */}
              <div className="bg-green-50 rounded-2xl p-6 border border-green-200">
                <h4 className="font-semibold text-green-800 mb-3">🎁 En vous abonnant, vous recevez :</h4>
                <ul className="space-y-2 text-green-700 text-sm">
                  <li>• Nos derniers articles de blog en avant-première</li>
                  <li>• Des conseils nutritionnels personnalisés</li>
                  <li>• 10% de réduction sur votre première commande</li>
                  <li>• Des recettes exclusives chaque saison</li>
                  <li>• Des invitations aux événements de la ferme</li>
                </ul>
              </div>

              {/* Confidentialité */}
              <div className="text-center">
                <p className="text-sm text-gray-500 mb-6">
                  Nous respectons votre vie privée. Vous pouvez vous désabonner à tout moment.
                  <br />
                  <Link href="/confidentialite" className="text-green-600 hover:underline">
                    Politique de confidentialité
                  </Link>
                </p>

                <motion.button
                  type="submit"
                  disabled={isSubmitting || !formData.email}
                  className="w-full bg-green-600 text-white py-4 px-8 rounded-xl font-semibold hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                  whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                  whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Inscription en cours...
                    </>
                  ) : (
                    <>
                      <span>📬</span>
                      S'abonner à la newsletter
                    </>
                  )}
                </motion.button>
              </div>
            </form>

            {/* Alternative */}
            <div className="text-center mt-8 pt-8 border-t border-gray-200">
              <p className="text-gray-600 mb-4">Pas prêt à vous abonner ?</p>
              <Link 
                href="/blog"
                className="text-green-600 hover:text-green-700 font-semibold"
              >
                Découvrez notre blog sans engagement →
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Témoignages */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Ils lisent déjà notre newsletter
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                name: "Aminata D.",
                role: "Maman & Cuisinière",
                text: "Grâce à la newsletter, je découvre des recettes healthy que mes enfants adorent ! Les conseils nutritionnels ont changé notre alimentation.",
                avatar: "👩‍🍳"
              },
              {
                name: "Moussa S.",
                role: "Agriculteur Partenaire",
                text: "Les articles sur les innovations agricoles m'aident à améliorer mes pratiques. Une source d'inspiration constante !",
                avatar: "👨‍🌾"
              }
            ].map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                className="bg-gray-50 rounded-2xl p-6 text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <div className="text-4xl mb-4">{testimonial.avatar}</div>
                <p className="text-gray-700 italic mb-4">"{testimonial.text}"</p>
                <div>
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-600">{testimonial.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}