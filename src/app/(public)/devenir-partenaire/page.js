// src/app/(public)/devenir-partenaire/page.js
'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function DevenirPartenairePage() {
  const [activeCategory, setActiveCategory] = useState('revendeurs');
  const [formData, setFormData] = useState({
    nom: '',
    entreprise: '',
    email: '',
    telephone: '',
    type_partenariat: '',
    message: '',
    experience: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulation d'envoi - À remplacer par votre API
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setSubmitStatus('success');
      setFormData({ 
        nom: '', 
        entreprise: '', 
        email: '', 
        telephone: '', 
        type_partenariat: '', 
        message: '',
        experience: '' 
      });
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const partenariatCategories = [
    {
      id: 'revendeurs',
      title: '🏪 Revendeurs & Commerçants',
      icon: '🏪',
      description: 'Vendez nos produits dans votre commerce',
      avantages: [
        'Marges compétitives sur tous les produits',
        'Formation et support commercial',
        'Matériel de merchandising fourni',
        'Livraison régulière et fiable',
        'Produits frais garantis'
      ],
      cibles: [
        'Épiceries et supermarchés',
        'Magasins bio et diététiques',
        'Restaurants et hôtels',
        'Boutiques de proximité'
      ]
    },
    {
      id: 'investisseurs',
      title: '💼 Investisseurs & Financeurs',
      icon: '💼',
      description: 'Investissez dans l\'agriculture du futur',
      avantages: [
        'Retour sur investissement attractif',
        'Impact social et environnemental positif',
        'Transparence totale sur l\'utilisation des fonds',
        'Suivi régulier des performances',
        'Opportunités d\'expansion'
      ],
      cibles: [
        'Business Angels',
        'Fonds d\'investissement',
        'Particuliers fortunés',
        'Institutions financières'
      ]
    },
    {
      id: 'producteurs',
      title: '🌱 Producteurs & Agriculteurs',
      icon: '🌱',
      description: 'Rejoignez notre réseau de producteurs',
      avantages: [
        'Débouchés garantis pour votre production',
        'Accès aux technologies agricoles modernes',
        'Formation aux pratiques biologiques',
        'Prix d\'achat équitables et stables',
        'Support technique continu'
      ],
      cibles: [
        'Agriculteurs biologiques',
        'Éleveurs locaux',
        'Producteurs maraîchers',
        'Coopératives agricoles'
      ]
    },
    {
      id: 'logistique',
      title: '🚚 Partenaires Logistiques',
      icon: '🚚',
      description: 'Collaborez pour une livraison optimale',
      avantages: [
        'Volume d\'activité régulier',
        'Paiements rapides et sécurisés',
        'Planification optimisée des tournées',
        'Support technique et formation',
        'Croissance mutuelle garantie'
      ],
      cibles: [
        'Sociétés de livraison',
        'Transporteurs indépendants',
        'Plateformes logistiques',
        'Services de coursage'
      ]
    }
  ];

  const temoignages = [
    {
      nom: "M. Diop",
      entreprise: "Épicerie Bio Dakar",
      role: "Revendeur partenaire",
      texte: "Depuis notre partenariat avec Djolof Farm, notre chiffre d'affaires a augmenté de 40%. La qualité des produits et la fiabilité des livraisons sont exceptionnelles.",
      image: "👨‍💼"
    },
    {
      nom: "Mme Ndiaye",
      entreprise: "Restaurant Le Terroir",
      role: "Cheffe partenaire",
      texte: "Les produits Djolof Farm ont transformé notre carte. La fraîcheur et la traçabilité nous permettent de proposer une expérience culinaire unique à nos clients.",
      image: "👩‍🍳"
    }
  ];

  const avantagesGeneraux = [
    {
      icon: '📈',
      title: 'Croissance Garantie',
      description: 'Bénéficiez de notre expertise et de notre marque reconnue'
    },
    {
      icon: '🔒',
      title: 'Sécurité',
      description: 'Contrats clairs et engagements mutuels respectés'
    },
    {
      icon: '🚀',
      title: 'Innovation',
      description: 'Accès aux dernières technologies agricoles et commerciales'
    },
    {
      icon: '🤝',
      title: 'Support Continu',
      description: 'Équipe dédiée à votre réussite et développement'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white pt-20">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-yellow-500 via-yellow-600 to-amber-600 text-white py-24 overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute top-10 right-10 text-8xl opacity-20">🤝</div>
        <div className="absolute bottom-10 left-10 text-8xl opacity-20">🚀</div>
        
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <motion.h1 
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Devenez Partenaire
          </motion.h1>
          <motion.p 
            className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-yellow-100"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Rejoignez la révolution agricole sénégalaise et développez votre activité avec nous
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <a 
              href="#formulaire"
              className="bg-white text-yellow-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-yellow-50 transition-colors shadow-lg"
            >
              Postuler maintenant
            </a>
            <a 
              href="#opportunites"
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white hover:text-yellow-600 transition-colors"
            >
              Découvrir les opportunités
            </a>
          </motion.div>
        </div>
      </section>

      {/* Chiffres Clés */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            {[
              { number: '50+', label: 'Partenaires Actifs', icon: '🤝' },
              { number: '85%', label: 'Taux de Réussite', icon: '📈' },
              { number: '2M', label: 'FCFA de CA Moyen', icon: '💰' },
              { number: '24h', label: 'Support Réactif', icon: '⚡' }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                className="p-6"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="text-4xl mb-2">{stat.icon}</div>
                <div className="text-3xl font-bold text-yellow-600 mb-2">{stat.number}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Opportunités de Partenariat */}
      <section id="opportunites" className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Choisissez Votre Type de Partenariat
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Plusieurs opportunités s'offrent à vous pour collaborer avec Djolof Farm et développer votre activité
            </p>
          </motion.div>

          {/* Navigation Catégories */}
<motion.div
  className="flex flex-wrap gap-4 justify-center mb-12"
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6, delay: 0.2 }}
  viewport={{ once: true }}
>
  {partenariatCategories.map((category) => (
    <button
      key={category.id}
      onClick={() => setActiveCategory(category.id)}
      className={`flex flex-col items-center gap-2 px-4 py-4 rounded-2xl transition-all duration-300 min-w-[140px] ${
        activeCategory === category.id
          ? 'bg-yellow-500 text-white shadow-lg'
          : 'bg-white text-gray-700 hover:bg-yellow-50 border border-gray-200'
      }`}
    >
      <span className="text-2xl">{category.icon}</span>
      <div className="text-center">
        <div className="font-semibold text-xs leading-tight">
          {category.title.replace(/[🏪💼🌱🚚]/g, '').trim()}
        </div>
      </div>
    </button>
  ))}
</motion.div>

          {/* Contenu Catégorie Active */}
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-3xl shadow-xl overflow-hidden"
          >
            {partenariatCategories.map((category) => (
              category.id === activeCategory && (
                <div key={category.id} className="p-8">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 bg-yellow-100 rounded-2xl flex items-center justify-center text-3xl">
                      {category.icon}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">{category.title}</h3>
                      <p className="text-gray-600">{category.description}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Avantages */}
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                        <span>✨</span>
                        Avantages du Partenariat
                      </h4>
                      <ul className="space-y-3">
                        {category.avantages.map((avantage, index) => (
                          <li key={index} className="flex items-center gap-3 text-gray-700">
                            <span className="w-2 h-2 bg-yellow-400 rounded-full"></span>
                            {avantage}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Cibles */}
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                        <span>🎯</span>
                        Profils Recherchés
                      </h4>
                      <ul className="space-y-3">
                        {category.cibles.map((cible, index) => (
                          <li key={index} className="flex items-center gap-3 text-gray-700">
                            <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                            {cible}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* CTA Spécifique */}
                  <div className="mt-8 p-6 bg-yellow-50 rounded-2xl border border-yellow-200">
                    <h4 className="font-semibold text-yellow-800 mb-2">Prêt à nous rejoindre ?</h4>
                    <p className="text-yellow-700 text-sm mb-4">
                      Postulez dès maintenant pour devenir {category.title.toLowerCase()} avec Djolof Farm
                    </p>
                    <a 
                      href="#formulaire"
                      className="inline-block bg-yellow-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-yellow-600 transition-colors"
                    >
                      Postuler pour ce partenariat
                    </a>
                  </div>
                </div>
              )
            ))}
          </motion.div>
        </div>
      </section>

      {/* Avantages Généraux */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Pourquoi Choisir Djolof Farm ?
            </h2>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {avantagesGeneraux.map((avantage, index) => (
              <motion.div
                key={avantage.title}
                className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <div className="w-16 h-16 bg-yellow-100 rounded-2xl flex items-center justify-center text-2xl mx-auto mb-4">
                  {avantage.icon}
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{avantage.title}</h3>
                <p className="text-gray-600 text-sm">{avantage.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Témoignages */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Ils Nous Font Confiance
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {temoignages.map((temoignage, index) => (
              <motion.div
                key={temoignage.nom}
                className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 border border-green-200"
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="text-4xl">{temoignage.image}</div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{temoignage.nom}</h4>
                    <p className="text-green-600 text-sm">{temoignage.role}</p>
                    <p className="text-gray-600 text-sm">{temoignage.entreprise}</p>
                  </div>
                </div>
                <p className="text-gray-700 italic">"{temoignage.texte}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Formulaire de Candidature */}
      <section id="formulaire" className="py-16 bg-gradient-to-br from-yellow-400 to-amber-500">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div
            className="bg-white rounded-3xl shadow-2xl p-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Postulez Maintenant
              </h2>
              <p className="text-gray-600">
                Remplissez ce formulaire et notre équipe vous recontactera sous 24h
              </p>
            </div>

            {submitStatus === 'success' && (
              <motion.div
                className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                    ✓
                  </div>
                  <div>
                    <p className="font-semibold text-green-800">Candidature envoyée !</p>
                    <p className="text-green-600 text-sm">Nous vous recontacterons dans les plus brefs délais.</p>
                  </div>
                </div>
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Nom complet *
                  </label>
                  <input
                    type="text"
                    name="nom"
                    value={formData.nom}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-yellow-500 focus:ring-2 focus:ring-yellow-200 transition-all duration-200"
                    placeholder="Votre nom complet"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Entreprise / Structure
                  </label>
                  <input
                    type="text"
                    name="entreprise"
                    value={formData.entreprise}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-yellow-500 focus:ring-2 focus:ring-yellow-200 transition-all duration-200"
                    placeholder="Nom de votre entreprise"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-yellow-500 focus:ring-2 focus:ring-yellow-200 transition-all duration-200"
                    placeholder="votre@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Téléphone *
                  </label>
                  <input
                    type="tel"
                    name="telephone"
                    value={formData.telephone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-yellow-500 focus:ring-2 focus:ring-yellow-200 transition-all duration-200"
                    placeholder="+221 XX XXX XX XX"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Type de partenariat *
                  </label>
                  <select
                    name="type_partenariat"
                    value={formData.type_partenariat}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-yellow-500 focus:ring-2 focus:ring-yellow-200 transition-all duration-200"
                  >
                    <option value="">Sélectionnez un type</option>
                    <option value="revendeur">Revendeur / Commerçant</option>
                    <option value="investisseur">Investisseur</option>
                    <option value="producteur">Producteur / Agriculteur</option>
                    <option value="logistique">Partenaire Logistique</option>
                    <option value="autre">Autre</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Expérience dans le domaine
                  </label>
                  <input
                    type="text"
                    name="experience"
                    value={formData.experience}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-yellow-500 focus:ring-2 focus:ring-yellow-200 transition-all duration-200"
                    placeholder="Années d'expérience ou domaine"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Votre motivation / projet *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-yellow-500 focus:ring-2 focus:ring-yellow-200 transition-all duration-200 resize-none"
                  placeholder="Décrivez votre projet, vos motivations et comment vous envisagez ce partenariat..."
                />
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-yellow-500 text-white py-4 px-8 rounded-xl font-bold hover:bg-yellow-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Envoi en cours...
                  </>
                ) : (
                  <>
                    <span>🚀</span>
                    Envoyer ma candidature
                  </>
                )}
              </motion.button>

              <p className="text-center text-gray-500 text-sm">
                Notre équipe vous recontactera dans les 24 heures pour discuter de votre projet
              </p>
            </form>
          </motion.div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-16 bg-gradient-to-r from-green-600 to-green-700 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.h2
            className="text-3xl md:text-4xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Prêt à Rejoindre l'Aventure Djolof Farm ?
          </motion.h2>
          <motion.p
            className="text-xl mb-8 text-green-100"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Ensemble, révolutionnons l'agriculture sénégalaise et créons de la valeur pour tous
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <a 
              href="#formulaire"
              className="bg-white text-green-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-green-50 transition-colors shadow-lg"
            >
              Postuler maintenant
            </a>
            <a 
              href="tel:+221788265985"
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white hover:text-green-700 transition-colors"
            >
              Nous appeler
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}