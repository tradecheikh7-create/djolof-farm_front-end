// src/app/(public)/faq/page.js
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

export default function FAQPage() {
  const [openItems, setOpenItems] = useState({});

  const toggleItem = (id) => {
    setOpenItems(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const faqCategories = [
    {
      id: 'commandes',
      title: '🛒 Commandes & Paiement',
      icon: '🛒',
      items: [
        {
          id: 'commande-1',
          question: "Comment passer commande sur Djolof Farm ?",
          answer: "Vous pouvez passer commande de 3 façons : 1) Directement sur notre site web, 2) Par téléphone au +221 78 826 59 85, 3) Via nos réseaux sociaux (Facebook et Instagram). Sur le site, il suffit de parcourir nos produits, d'ajouter au panier et de finaliser votre commande."
        },
        {
          id: 'commande-2',
          question: "Quels sont les modes de paiement acceptés ?",
          answer: "Nous acceptons les paiements en espèces à la livraison, Wave, Orange Money, et les virements bancaires. Les paiements en ligne sécurisés seront bientôt disponibles."
        },
        {
          id: 'commande-3',
          question: "Puis-je modifier ou annuler ma commande ?",
          answer: "Vous pouvez modifier ou annuler votre commande dans les 2 heures suivant sa passation. Passé ce délai, veuillez nous contacter directement par téléphone. Les commandes en préparation ne peuvent plus être modifiées."
        },
        {
          id: 'commande-4',
          question: "Y a-t-il un minimum de commande ?",
          answer: "Le minimum de commande est de 5 000 FCFA pour la livraison à Dakar. Pour les commandes en dehors de Dakar, le minimum peut varier selon la zone."
        }
      ]
    },
    {
      id: 'livraison',
      title: '🚚 Livraison & Retrait',
      icon: '🚚',
      items: [
        {
          id: 'livraison-1',
          question: "Quelles sont vos zones de livraison ?",
          answer: "Nous livrons dans tout Dakar et sa banlieue (Pikine, Guédiawaye, Rufisque). Pour les autres régions, contactez-nous pour étudier la faisabilité. Les frais de livraison varient selon la zone."
        },
        {
          id: 'livraison-2',
          question: "Quels sont vos délais de livraison ?",
          answer: "À Dakar : livraison sous 24h pour les commandes passées avant 14h. En banlieue : 24-48h. Nous vous informons par SMS ou appel téléphonique avant la livraison."
        },
        {
          id: 'livraison-3',
          question: "Puis-je retirer ma commande sur place ?",
          answer: "Oui ! Nous proposons le retrait gratuit à notre point de vente au Plateau, Rue 12. Les horaires de retrait sont du lundi au samedi de 8h à 18h."
        },
        {
          id: 'livraison-4',
          question: "Que faire si je suis absent lors de la livraison ?",
          answer: "Notre livreur vous appellera pour convenir d'un nouveau créneau. Après 2 tentatives infructueuses, la commande sera ramenée à notre dépôt et des frais de relivraison pourront s'appliquer."
        }
      ]
    },
    {
      id: 'produits',
      title: '🌱 Produits & Qualité',
      icon: '🌱',
      items: [
        {
          id: 'produit-1',
          question: "Vos produits sont-ils vraiment bio ?",
          answer: "Absolument ! Tous nos produits sont cultivés selon les standards de l'agriculture biologique, sans pesticides ni engrais chimiques. Nous travaillons en circuit court pour garantir fraîcheur et traçabilité."
        },
        {
          id: 'produit-2',
          question: "Comment garantir la fraîcheur des produits ?",
          answer: "Nous pratiquons la récolte sur commande et maintenons une chaîne du froid optimale. Nos œufs sont récoltés quotidiennement et nos produits laitiers proviennent de traite du jour."
        },
        {
          id: 'produit-3',
          question: "Proposez-vous des produits de saison ?",
          answer: "Oui, nous suivons le rythme des saisons pour vous proposer des produits au meilleur de leur qualité nutritionnelle et gustative. Consultez régulièrement notre catalogue pour découvrir les nouveautés."
        },
        {
          id: 'produit-4',
          question: "Comment fonctionne la traçabilité des produits ?",
          answer: "Chaque produit dispose d'un QR code unique qui vous permet de retracer son histoire complète : origine, méthodes de culture, date de récolte, et analyses qualité."
        }
      ]
    },
    {
      id: 'service',
      title: '💼 Service Client',
      icon: '💼',
      items: [
        {
          id: 'service-1',
          question: "Comment contacter le service client ?",
          answer: "Notre service client est disponible du lundi au samedi de 8h à 18h au +221 78 826 59 85, par email à contact@djoloffarm.sn, ou via notre formulaire de contact en ligne."
        },
        {
          id: 'service-2',
          question: "Que faire en cas de problème avec ma commande ?",
          answer: "Contactez-nous immédiatement par téléphone avec votre numéro de commande. Nous nous engageons à résoudre tout problème sous 24h (produit manquant, qualité non conforme, etc.)."
        },
        {
          id: 'service-3',
          question: "Proposez-vous des programmes fidélité ?",
          answer: "Oui ! Notre programme fidélité vous offre des points à chaque commande, échangeables contre des réductions, produits offerts ou avantages exclusifs. Inscrivez-vous sur notre site."
        },
        {
          id: 'service-4',
          question: "Puis-je devenir revendeur Djolof Farm ?",
          answer: "Nous développons un réseau de partenaires revendeurs. Contactez-nous à partenariat@djoloffarm.sn pour étudier les opportunités de collaboration."
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-600 via-green-700 to-green-800 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <motion.h1 
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Foire Aux Questions
          </motion.h1>
          <motion.p 
            className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-green-100"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Trouvez rapidement des réponses à vos questions les plus fréquentes
          </motion.p>
        </div>
      </section>

      {/* Recherche et Navigation */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-8 items-center justify-between">
            {/* Barre de recherche */}
            <motion.div 
              className="w-full lg:w-96"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative">
                <input
                  type="text"
                  placeholder="Rechercher une question..."
                  className="w-full px-4 py-3 pl-12 rounded-xl border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all duration-200"
                />
                <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg">
                  🔍
                </span>
              </div>
            </motion.div>

            {/* Navigation rapide */}
            <motion.div 
              className="flex flex-wrap gap-3 justify-center"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {faqCategories.map((category) => (
                <a
                  key={category.id}
                  href={`#${category.id}`}
                  className="flex items-center gap-2 px-4 py-2 bg-green-100 text-green-800 rounded-full hover:bg-green-200 transition-colors duration-200"
                >
                  <span>{category.icon}</span>
                  <span className="text-sm font-medium">{category.title.split(' ')[0]}</span>
                </a>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4">
          {faqCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.id}
              id={category.id}
              className="mb-16"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center gap-3">
                <span className="text-3xl">{category.icon}</span>
                {category.title}
              </h2>

              <div className="space-y-4">
                {category.items.map((item, itemIndex) => (
                  <motion.div
                    key={item.id}
                    className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: (categoryIndex * 0.1) + (itemIndex * 0.05) }}
                  >
                    <button
                      onClick={() => toggleItem(item.id)}
                      className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors duration-200"
                    >
                      <h3 className="text-lg font-semibold text-gray-900 pr-4">
                        {item.question}
                      </h3>
                      <motion.span
                        animate={{ rotate: openItems[item.id] ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                        className="text-green-600 text-xl flex-shrink-0"
                      >
                        ▼
                      </motion.span>
                    </button>

                    <AnimatePresence>
                      {openItems[item.id] && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-4 border-t border-gray-100 pt-4">
                            <p className="text-gray-600 leading-relaxed">
                              {item.answer}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-green-600 to-green-700 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.h2
            className="text-3xl md:text-4xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Vous n'avez pas trouvé de réponse ?
          </motion.h2>
          <motion.p
            className="text-xl mb-8 text-green-100"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Notre équipe est à votre écoute pour répondre à toutes vos questions
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link 
              href="/contact"
              className="bg-white text-green-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-green-50 transition-colors shadow-lg"
            >
              Nous contacter
            </Link>
            <a 
              href="tel:+221788265985"
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white hover:text-green-700 transition-colors"
            >
              Appeler maintenant
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}