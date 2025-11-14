// src/app/(public)/contact/page.js
'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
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
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactMethods = [
    {
      icon: '📞',
      title: 'Téléphone',
      details: '+221 78 826 59 85',
      description: 'Service client disponible',
      link: 'tel:+221788265985',
      color: 'green'
    },
    {
      icon: '✉️',
      title: 'Email',
      details: 'contact@djoloffarm.sn',
      description: 'Réponse sous 24h',
      link: 'mailto:contact@djoloffarm.sn',
      color: 'blue'
    },
    {
      icon: '📍',
      title: 'Adresse',
      details: 'Dakar, Sénégal',
      description: 'Plateau, Rue 12',
      link: 'https://maps.google.com',
      color: 'purple'
    },
    {
      icon: '🕒',
      title: 'Horaires',
      details: 'Lun - Ven: 8h - 18h',
      description: 'Sam: 9h - 13h',
      color: 'orange'
    }
  ];

  const departments = [
    {
      name: 'Service Client',
      email: 'client@djoloffarm.sn',
      phone: '+221 78 826 59 85',
      description: 'Commandes, livraisons, réclamations'
    },
    {
      name: 'Commercial',
      email: 'commercial@djoloffarm.sn',
      phone: '+221 78 826 59 86',
      description: 'Partenariats, grossistes, revendeurs'
    },
    {
      name: 'Technique',
      email: 'technique@djoloffarm.sn',
      phone: '+221 78 826 59 87',
      description: 'Support technique, problèmes site web'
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
            Contactez-nous
          </motion.h1>
          <motion.p 
            className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-green-100"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Une question ? Un projet ? Notre équipe est à votre écoute
          </motion.p>
        </div>
      </section>

      {/* Méthodes de Contact */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {contactMethods.map((method, index) => (
              <motion.div
                key={method.title}
                className="bg-white rounded-2xl shadow-lg p-6 text-center hover:shadow-xl transition-all duration-300 group"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-2xl mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 ${
                  method.color === 'green' ? 'bg-green-100 text-green-600' :
                  method.color === 'blue' ? 'bg-blue-100 text-blue-600' :
                  method.color === 'purple' ? 'bg-purple-100 text-purple-600' :
                  'bg-orange-100 text-orange-600'
                }`}>
                  {method.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{method.title}</h3>
                {method.link ? (
                  <a 
                    href={method.link}
                    className="text-green-600 font-semibold text-lg hover:text-green-700 transition-colors block mb-1"
                  >
                    {method.details}
                  </a>
                ) : (
                  <p className="text-gray-900 font-semibold text-lg mb-1">{method.details}</p>
                )}
                <p className="text-gray-600 text-sm">{method.description}</p>
              </motion.div>
            ))}
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Formulaire de Contact */}
            <motion.div
              className="bg-white rounded-2xl shadow-lg p-8"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Envoyez-nous un message</h2>
              <p className="text-gray-600 mb-8">
                Remplissez le formulaire ci-dessous et nous vous répondrons dans les plus brefs délais.
              </p>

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
                      <p className="font-semibold text-green-800">Message envoyé !</p>
                      <p className="text-green-600 text-sm">Nous vous répondrons dans les plus brefs délais.</p>
                    </div>
                  </div>
                </motion.div>
              )}

              {submitStatus === 'error' && (
                <motion.div
                  className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center text-red-600">
                      ✕
                    </div>
                    <div>
                      <p className="font-semibold text-red-800">Erreur d'envoi</p>
                      <p className="text-red-600 text-sm">Veuillez réessayer ou nous contacter par téléphone.</p>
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
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all duration-200"
                      placeholder="Votre nom"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Téléphone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all duration-200"
                      placeholder="+221 XX XXX XX XX"
                    />
                  </div>
                </div>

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
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all duration-200"
                    placeholder="votre@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Sujet *
                  </label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all duration-200"
                  >
                    <option value="">Sélectionnez un sujet</option>
                    <option value="commande">Commande de produits</option>
                    <option value="livraison">Question sur la livraison</option>
                    <option value="produit">Information sur un produit</option>
                    <option value="reclamation">Réclamation</option>
                    <option value="partenariat">Proposition de partenariat</option>
                    <option value="autre">Autre</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="6"
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all duration-200 resize-none"
                    placeholder="Décrivez votre demande en détail..."
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-green-600 text-white py-4 px-8 rounded-xl font-semibold hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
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
                      <span>📨</span>
                      Envoyer le message
                    </>
                  )}
                </motion.button>
              </form>
            </motion.div>

            {/* Informations supplémentaires */}
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              {/* Services par département */}
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Services par département</h2>
                <div className="space-y-6">
                  {departments.map((dept, index) => (
                    <motion.div
                      key={dept.name}
                      className="border border-gray-200 rounded-xl p-6 hover:border-green-300 transition-colors"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.6 + (index * 0.1) }}
                    >
                      <h3 className="font-semibold text-gray-900 mb-2 text-lg">{dept.name}</h3>
                      <p className="text-gray-600 text-sm mb-3">{dept.description}</p>
                      <div className="space-y-1 text-sm">
                        <a href={`mailto:${dept.email}`} className="text-green-600 hover:text-green-700 block">
                          ✉️ {dept.email}
                        </a>
                        <a href={`tel:${dept.phone}`} className="text-green-600 hover:text-green-700 block">
                          📞 {dept.phone}
                        </a>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Carte et Localisation */}
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Notre localisation</h2>
                <div className="bg-gray-100 rounded-xl p-4 h-64 flex items-center justify-center text-gray-500 mb-4">
                  <div className="text-center">
                    <div className="text-4xl mb-2">🗺️</div>
                    <p>Carte interactive</p>
                    <p className="text-sm">(Intégrez Google Maps ici)</p>
                  </div>
                </div>
                <div className="space-y-3 text-gray-600">
                  <p className="flex items-center gap-2">
                    <span>📍</span>
                    <span>Plateau, Rue 12 - Dakar, Sénégal</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <span>🚗</span>
                    <span>Parking disponible sur place</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <span>🚌</span>
                    <span>Accès facile par transports en commun</span>
                  </p>
                </div>
              </div>

              {/* Réseaux Sociaux */}
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Suivez-nous</h2>
                <p className="text-gray-600 mb-4">
                  Restez connecté avec Djolof Farm sur les réseaux sociaux pour ne rien manquer de nos actualités.
                </p>
                <div className="flex gap-4">
                  {[
                    { 
                  name: 'Facebook', 
                  icon: '/images/rs/facebook2.svg', 
                  url: 'https://www.facebook.com/' 
                },
                { 
                  name: 'Instagram', 
                  icon: '/images/rs/instagram2.svg', 
                  url: 'https://www.instagram.com/' 
                },
                { 
                  name: 'LinkedIn', 
                  icon: '/images/rs/linkdin2.svg', 
                  url: 'https://www.linkedin.com/company/107718723/admin/page-posts/published/' 
                },
                { 
                  name: 'TikTok', 
                  icon: '/images/rs/tiktok2.svg', 
                  url: 'https://www.tiktok.com/@djolof.farm' 
                },
                { 
                  name: 'X', 
                  icon: '/images/rs/x2.svg', 
                  url: 'https://x.com/FarmDjolof' 
                }
                  ].map((social) => (
                    <motion.a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={`Suivez Djolof Farm sur ${social.name}`}
                      className={`w-12 h-12 ${social.color} rounded-xl flex items-center justify-center transition-all duration-200 overflow-hidden group`}
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Image 
                        src={social.icon}
                        alt={`Djolof Farm sur ${social.name}`}
                        width={24}
                        height={24}
                        className="object-contain filter brightness-0 invert group-hover:brightness-100 group-hover:invert-0 transition-all duration-200"
                      />
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-green-600 to-green-700 text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <motion.h2
            className="text-3xl md:text-4xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Besoin d'une réponse immédiate ?
          </motion.h2>
          <motion.p
            className="text-xl mb-8 max-w-2xl mx-auto text-green-100"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Appelez-nous directement pour un service personnalisé et rapide
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <a 
              href="tel:+221788265985"
              className="bg-white text-green-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-green-50 transition-colors shadow-lg flex items-center gap-3"
            >
              <span>📞</span>
              Appeler le +221 78 826 59 85
            </a>
            <Link 
              href="/faq"
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white hover:text-green-700 transition-colors"
            >
              Consulter la FAQ
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}