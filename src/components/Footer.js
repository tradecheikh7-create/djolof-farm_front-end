'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Section Principale - 3 Colonnes */}
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          
          {/* Colonne 1 - Logo et Description */}
          <motion.div 
            className="space-y-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            {/* Logo Image */}
            <div className="mb-4">
              <Image 
                src="/images/logo/logo-S.png"
                alt="Djolof Farm Logo"
                width={160}
                height={60}
                className="object-contain"
              />
            </div>
            
            {/* Description */}
            <p className="text-gray-300 leading-relaxed text-sm">
              La ferme du futur, aujourd'hui accessible à tous. Nous révolutionnons l'agriculture 
              sénégalaise avec des produits bio traçables et une technologie innovante.
            </p>
            
            {/* Réseaux sociaux - CORRIGÉ */}
            <div className="flex space-x-4 pt-4">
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
                  className="w-10 h-10 rounded-lg flex items-center justify-center hover:bg-green-600 transition-colors duration-200 overflow-hidden group"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Image 
                    src={social.icon}
                    alt={`Suivez Djolof Farm sur ${social.name}`}
                    width={24}
                    height={24}
                    className="object-contain group-hover:brightness-0 group-hover:invert transition-all duration-200"
                  />
                </motion.a>
              ))}
            </div>
          </motion.div>

<motion.div 
  className="space-y-4"
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6, delay: 0.1 }}
  viewport={{ once: true }}
>
  <h3 className="text-lg font-semibold text-white mb-4">Liens rapides</h3>
  <div className="space-y-3">
    {[
      { label: 'Nos Produits', href: '/produits' },
      { label: 'Notre Histoire', href: '/histoire' },
      { label: 'Traçabilité', href: '/tracabilite' },
      { label: 'Livraison', href: '/livraison' },
      { label: 'FAQ', href: '/faq', description: 'Questions fréquentes' },
      { label: 'Contact', href: '/contact', description: 'Nous écrire' },
      { label: 'Blog', href: '/blog' }
    ].map((link) => (
      <motion.div
        key={link.href}
        whileHover={{ x: 5 }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        <Link 
          href={link.href}
          className="text-gray-300 hover:text-green-400 transition-colors duration-200 text-sm flex items-center gap-2 group"
          title={link.description}
        >
          <span className="text-green-500 text-xs">›</span>
          <div>
            <div className="font-medium">{link.label}</div>
            {link.description && (
              <div className="text-xs text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                {link.description}
              </div>
            )}
          </div>
        </Link>
      </motion.div>
    ))}
  </div>
</motion.div>

          {/* Colonne 3 - Contact */}
          <motion.div 
            className="space-y-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold text-white mb-4">Contact</h3>
            <div className="space-y-3">
              {/* Adresse */}
              <div className="flex items-start gap-3">
                <span className="text-green-500 mt-0.5">📍</span>
                <div>
                  <p className="text-gray-300 text-sm font-medium">Dakar, Sénégal</p>
                  <p className="text-gray-400 text-xs">Plateau, Rue 12</p>
                </div>
              </div>
              
              {/* Téléphone */}
              <div className="flex items-center gap-3">
                <span className="text-green-500">📞</span>
                <a 
                  href="tel:+221788265985" 
                  className="text-gray-300 hover:text-green-400 transition-colors duration-200 text-sm"
                >
                  +221 78 826 59 85
                </a>
              </div>
              
              {/* Email */}
              <div className="flex items-center gap-3">
                <span className="text-green-500">✉️</span>
                <a 
                  href="mailto:contact@djoloffarm.sn" 
                  className="text-gray-300 hover:text-green-400 transition-colors duration-200 text-sm"
                >
                  contact@djoloffarm.sn
                </a>
              </div>
              
              {/* Horaires */}
              <div className="flex items-start gap-3 pt-2">
                <span className="text-green-500 mt-0.5">🕒</span>
                <div>
                  <p className="text-gray-300 text-sm font-medium">Lun - Ven: 8h - 18h</p>
                  <p className="text-gray-400 text-xs">Sam: 9h - 13h</p>
                </div>
              </div>
            </div>
            
            {/* Bouton Contact */}
            <motion.div
              className="pt-4"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link 
                href="/contact"
                className="inline-block bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg text-sm font-medium transition-colors duration-200"
              >
                Nous contacter
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Section Bas de Footer */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <div className="text-gray-400 text-sm text-center md:text-left">
              © 2024 Djolof Farm. Tous droits réservés.
            </div>
            
            {/* Powered by */}
            <div className="text-gray-400 text-sm flex items-center gap-2">
              <span>Powered by</span>
              <motion.span 
                className="text-green-400 font-semibold"
                whileHover={{ scale: 1.05 }}
              >
                cheikh
              </motion.span>
            </div>
            
            {/* Liens légaux */}
            <div className="flex space-x-6 text-sm">
              <Link 
                href="/confidentialite" 
                className="text-gray-400 hover:text-green-400 transition-colors duration-200"
              >
                Confidentialité
              </Link>
              <Link 
                href="/conditions" 
                className="text-gray-400 hover:text-green-400 transition-colors duration-200"
              >
                Conditions
              </Link>
              <Link 
                href="/cookies" 
                className="text-gray-400 hover:text-green-400 transition-colors duration-200"
              >
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}