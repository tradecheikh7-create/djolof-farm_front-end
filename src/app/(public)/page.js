'use client';

import { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import { motion, useInView, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { productsAPI } from '@/lib/api';

// Composant ParticleBackground modernisé
const ParticleBackground = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  const particles = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    type: i % 3 === 0 ? 'leaf' : i % 3 === 1 ? 'grain' : 'circle',
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: Math.random() * 3,
    duration: 20 + Math.random() * 10,
    size: 8 + Math.random() * 16,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className={`absolute ${
            particle.type === 'leaf' 
              ? 'text-green-300 opacity-20' 
              : particle.type === 'grain'
              ? 'text-yellow-300 opacity-15'
              : 'text-green-200 opacity-10'
          }`}
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            fontSize: `${particle.size}px`,
          }}
          animate={{
            y: [0, -100, -200, -300],
            x: [0, Math.random() * 30 - 15, Math.random() * 30 - 15, 0],
            rotate: [0, 90, 180, 270],
            opacity: [0, 0.3, 0.3, 0],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {particle.type === 'leaf' ? '🍃' : particle.type === 'grain' ? '🌾' : '●'}
        </motion.div>
      ))}
    </div>
  );
};

// Nouvelle Hero Section modernisée
const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-white via-green-50 to-green-100">
      <ParticleBackground />
      
      {/* Overlay de texture organique */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center mix-blend-overlay opacity-10"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Texte Principal */}
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              {/* Badge élégant */}
              <motion.div
                className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium mb-8"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                Agriculture 4.0 • Sénégal
              </motion.div>

              {/* Titre principal avec animation séquentielle */}
              <motion.h1 
                className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                <motion.span
                  className="block"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5, duration: 0.7 }}
                >
                  La ferme du futur
                </motion.span>
                <motion.span
                  className="block text-green-600 mt-2 bg-gradient-to-r from-green-600 to-green-700 bg-clip-text text-transparent"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8, duration: 0.7 }}
                >
                  cultive votre confiance
                </motion.span>
              </motion.h1>

              {/* Sous-titre */}
              <motion.p 
                className="text-xl md:text-2xl text-gray-600 mb-8 max-w-2xl leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1, duration: 0.6 }}
              >
                Œufs bio traçables & produits laitiers artisanaux 
                <span className="block text-green-700 font-semibold">livrés près de chez vous</span>
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4, duration: 0.6 }}
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link 
                    href="/produits"
                    className="bg-green-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-green-700 transition-all duration-300 inline-flex items-center shadow-lg hover:shadow-xl group"
                  >
                    Découvrez nos produits
                    <motion.span
                      className="ml-3 group-hover:translate-x-1 transition-transform duration-300"
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      →
                    </motion.span>
                  </Link>
                </motion.div>
                
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link 
                    href="/histoire"
                    className="text-green-700 px-8 py-4 rounded-xl font-semibold text-lg hover:text-green-800 transition-all duration-300 inline-flex items-center border-2 border-green-200 hover:border-green-300 bg-white/80 backdrop-blur-sm"
                  >
                    Voir notre histoire
                    <span className="ml-2">👑</span>
                  </Link>
                </motion.div>
              </motion.div>

              {/* Stats en bas */}
              <motion.div
                className="flex flex-wrap gap-6 mt-12 justify-center lg:justify-start"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.7, duration: 0.6 }}
              >
                {[
                  { number: '100%', text: 'Bio & Naturel' },
                  { number: '24h', text: 'Livraison Fraîcheur' },
                  { number: '✓', text: 'Traçabilité Totale' }
                ].map((stat, index) => (
                  <motion.div
                    key={stat.text}
                    className="text-center"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1.9 + index * 0.1, duration: 0.5 }}
                  >
                    <div className="text-2xl font-bold text-green-600">{stat.number}</div>
                    <div className="text-sm text-gray-500 mt-1">{stat.text}</div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>

          {/* Visuel avec photo stylisée */}
          <div className="relative">
            <motion.div
              className="relative rounded-3xl overflow-hidden shadow-2xl"
              initial={{ opacity: 0, x: 50, rotate: 2 }}
              animate={{ opacity: 1, x: 0, rotate: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
            >
              {/* Image principale */}
              <div className="relative h-[500px] lg:h-[600px] rounded-3xl overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                  alt="Poules en liberté à la ferme Djolof"
                  className="w-full h-full object-cover"
                />
                
                {/* Overlay moderne */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-white/10"></div>
                
                {/* Éléments flottants animés */}
                <motion.div
                  className="absolute top-6 right-6 bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-lg"
                  initial={{ opacity: 0, y: -20, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: 1.2, duration: 0.6 }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-sm font-semibold text-gray-700">En direct de la ferme</span>
                  </div>
                </motion.div>

                <motion.div
                  className="absolute bottom-6 left-6 bg-yellow-400 text-green-900 rounded-2xl p-4 shadow-lg"
                  initial={{ opacity: 0, x: -20, scale: 0.8 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  transition={{ delay: 1.5, duration: 0.6 }}
                >
                  <div className="text-center">
                    <div className="text-lg font-bold">Œufs Frais</div>
                    <div className="text-sm">Poules élevées en plein air</div>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Élément décoratif arrière */}
            <motion.div
              className="absolute -z-10 -bottom-8 -right-8 w-64 h-64 bg-green-200 rounded-3xl opacity-40"
              initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
              animate={{ opacity: 0.4, scale: 1, rotate: 0 }}
              transition={{ duration: 1.2, delay: 0.8 }}
            />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 0.6 }}
      >
        <motion.div
          className="w-6 h-10 border-2 border-green-600 rounded-full flex justify-center"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <motion.div
            className="w-1 h-3 bg-green-600 rounded-full mt-2"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

// Composant ValueCard pour la section valeurs
const ValueCard = ({ icon, title, description, delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.3 });

  return (
    <motion.div
      ref={ref}
      className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ 
        scale: 1.02,
        borderColor: '#20552b',
      }}
    >
      <div className="text-5xl mb-6 text-green-600">{icon}</div>
      <h3 className="text-2xl font-bold mb-4 text-gray-800">{title}</h3>
      <p className="text-gray-600 leading-relaxed text-lg">{description}</p>
    </motion.div>
  );
};

// Composant ProductCard avec effet de zoom
const ProductCard = ({ product, index }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="bg-white rounded-2xl shadow-lg overflow-hidden group cursor-pointer"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true, threshold: 0.3 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      <div className="relative overflow-hidden">
        <motion.img 
          src={product.image_url || 'https://images.unsplash.com/photo-1542838132-92c53300491e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'} 
          alt={product.name}
          className="w-full h-48 object-cover"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.3 }}
        />
        <AnimatePresence>
          {isHovered && (
            <motion.div
              className="absolute inset-0 bg-green-600 bg-opacity-90 flex items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.1, type: "spring", stiffness: 200 }}
              >
                <Link 
                  href={`/produits/${product.slug}`}
                  className="bg-white text-green-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-50 inline-block"
                >
                  Voir les détails
                </Link>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-semibold mb-2 text-gray-800">{product.name}</h3>
        <p className="text-gray-600 mb-4 line-clamp-2">{product.description}</p>
        <div className="flex justify-between items-center">
          <span className="text-2xl font-bold text-green-600">{product.price} FCFA</span>
          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
            <Link 
              href={`/produits/${product.slug}`}
              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors font-semibold"
            >
              Acheter
            </Link>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

// Composant Timeline pour le processus
const ProcessTimeline = () => {
  const steps = [
    { icon: '🌱', title: 'Semis Intelligent', description: 'Technologies IoT pour un semis de précision' },
    { icon: '💧', title: 'Irrigation Connectée', description: 'Gestion optimisée des ressources en eau' },
    { icon: '📊', title: 'Monitoring', description: 'Surveillance en temps réel de la croissance' },
    { icon: '🏷️', title: 'Traçabilité', description: 'QR code unique pour chaque produit' },
    { icon: '🚚', title: 'Livraison', description: 'Circuit court jusqu\'à votre table' },
  ];

  return (
    <div className="relative">
      <div className="flex overflow-x-auto pb-8 scrollbar-hide space-x-6 px-4">
        {steps.map((step, index) => (
          <motion.div
            key={index}
            className="flex-shrink-0 w-72 bg-white p-6 rounded-2xl shadow-lg border border-gray-100"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            viewport={{ once: true, threshold: 0.3 }}
            whileHover={{ 
              scale: 1.05,
              borderColor: '#edbb34',
            }}
          >
            <div className="text-4xl mb-4 text-green-600">{step.icon}</div>
            <h4 className="text-xl font-bold mb-3 text-gray-800">{step.title}</h4>
            <p className="text-gray-600">{step.description}</p>
            <div className="mt-4 text-yellow-500 font-bold text-sm">
              Étape {index + 1}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

// Composant QRAnimation pour la traçabilité
const QRAnimation = () => {
  const [isScanning, setIsScanning] = useState(false);

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md mx-auto">
      <div className="relative bg-gray-100 rounded-lg p-6">
        <motion.div
          className="w-48 h-48 mx-auto bg-white p-4 rounded border-2 border-green-600"
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {/* Simulation QR Code */}
          <div className="grid grid-cols-4 gap-1 w-full h-full">
            {Array.from({ length: 16 }).map((_, i) => (
              <div
                key={i}
                className={`bg-black rounded ${
                  i % 4 === 0 || i % 5 === 0 ? 'opacity-100' : 'opacity-20'
                }`}
              />
            ))}
          </div>
        </motion.div>

        {/* Scanner animation */}
        <motion.div
          className="absolute left-0 right-0 h-1 bg-green-500 rounded-full"
          initial={{ top: '10%' }}
          animate={isScanning ? { top: '90%' } : { top: '10%' }}
          transition={{
            duration: 2,
            repeat: Infinity,
            repeatType: "reverse",
          }}
          onAnimationComplete={() => setIsScanning(!isScanning)}
        />
      </div>

      <motion.div
        className="text-center mt-6"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h4 className="text-xl font-bold mb-2 text-gray-800">Scannez pour la traçabilité</h4>
        <p className="text-gray-600">Chaque produit a son histoire</p>
      </motion.div>
    </div>
  );
};

// Composant Carousel de Témoignages Horizontal
const TestimonialsCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(4);
  
  const testimonials = [
    {
      id: 1,
      name: "Aminata Diop",
      role: "Restauratrice",
      location: "Dakar",
      avatar: "https://images.unsplash.com/photo-1554151228-14d9def656e4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80",
      text: "Les produits Djolof Farm ont transformé mon restaurant. La fraîcheur des œufs et la qualité des légumes sont incomparables !",
      rating: 5
    },
    {
      id: 2,
      name: "Moussa Fall",
      role: "Chef de famille",
      location: "Thiès",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80",
      text: "Depuis que je commande chez Djolof Farm, ma famille mange plus sainement. La traçabilité des produits nous rassure.",
      rating: 5
    },
    {
      id: 3,
      name: "Fatou Bâ",
      role: "Nutritionniste",
      location: "Saint-Louis",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80",
      text: "Je recommande Djolof Farm à tous mes patients. Des produits bio, locaux et d'une qualité exceptionnelle.",
      rating: 5
    },
    {
      id: 4,
      name: "Ibrahima Ndiaye",
      role: "Commerçant",
      location: "Mbour",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80",
      text: "Partenaire depuis 2 ans, Djolof Farm m'a permis de développer mon commerce avec des produits de qualité.",
      rating: 5
    },
    {
      id: 5,
      name: "Khadija Sow",
      role: "Maman active",
      location: "Rufisque",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80",
      text: "Livraison rapide, produits frais et service client au top. Je ne commande plus ailleurs !",
      rating: 5
    },
    {
      id: 6,
      name: "Papa Diallo",
      role: "Agriculteur partenaire",
      location: "Kaolack",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80",
      text: "Travailler avec Djolof Farm m'a permis de moderniser mon exploitation et d'augmenter mes revenus.",
      rating: 5
    },
    {
      id: 7,
      name: "Marie Sarr",
      role: "Hôtelière",
      location: "Saly",
      avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
      text: "Mes clients adorent les produits Djolof Farm. La qualité constante fait toute la différence !",
      rating: 5
    },
    {
      id: 8,
      name: "Ousmane Gueye",
      role: "Entrepreneur",
      location: "Ziguinchor",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
      text: "Service impeccable et produits d'exception. Djolof Farm a révolutionné mon approche de l'alimentation.",
      rating: 5
    }
  ];

  // Nombre de colonnes visibles selon la taille de l'écran
  const getVisibleCount = () => {
    if (typeof window === 'undefined') return 4;
    if (window.innerWidth >= 1280) return 4; // xl
    if (window.innerWidth >= 1024) return 3; // lg
    if (window.innerWidth >= 768) return 2;  // md
    return 1; // mobile
  };

  useEffect(() => {
    const handleResize = () => {
      setVisibleCount(getVisibleCount());
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % Math.ceil(testimonials.length / visibleCount));
    }, 7000); // 7 secondes
    return () => clearInterval(interval);
  }, [testimonials.length, visibleCount]);

  const StarRating = ({ rating }) => {
    return (
      <div className="flex gap-1">
        {[...Array(5)].map((_, i) => (
          <motion.span
            key={i}
            className={`text-sm ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: i * 0.1 }}
          >
            ★
          </motion.span>
        ))}
      </div>
    );
  };

  const visibleTestimonials = testimonials.slice(
    currentIndex * visibleCount,
    (currentIndex + 1) * visibleCount
  );

  // Remplir avec des témoignages du début si nécessaire
  const filledTestimonials = [...visibleTestimonials];
  while (filledTestimonials.length < visibleCount) {
    filledTestimonials.push(testimonials[filledTestimonials.length]);
  }

  return (
    <section className="py-20 bg-gradient-to-br from-green-50 to-emerald-100">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-4 text-gray-800">Ce Que Disent Nos Clients</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Découvrez les expériences authentiques de ceux qui nous font confiance
          </p>
        </motion.div>

        <div className="relative">
          {/* Container du carousel */}
          <div className="overflow-hidden">
            <motion.div
              className="flex gap-6"
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
            >
              {filledTestimonials.map((testimonial, index) => (
                <motion.div
                  key={`${testimonial.id}-${currentIndex}`}
                  className="flex-shrink-0 w-full"
                  style={{ 
                    width: `calc(${100 / visibleCount}% - 1.5rem)`,
                    minWidth: `calc(${100 / visibleCount}% - 1.5rem)`
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-green-100 h-full">
                    {/* Note étoiles */}
                    <div className="flex justify-between items-start mb-4">
                      <StarRating rating={testimonial.rating} />
                      <div className="text-3xl text-green-200">❝</div>
                    </div>

                    {/* Texte du témoignage */}
                    <p className="text-gray-600 mb-6 leading-relaxed italic text-sm md:text-base">
                      "{testimonial.text}"
                    </p>

                    {/* Informations client */}
                    <div className="flex items-center gap-4">
                      <motion.img
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full object-cover border-2 border-green-200"
                        whileHover={{ scale: 1.1 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      />
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-800 text-sm md:text-base">{testimonial.name}</h4>
                        <p className="text-green-600 text-xs md:text-sm">{testimonial.role}</p>
                        <p className="text-gray-500 text-xs">{testimonial.location}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Navigation */}
          <div className="flex justify-center items-center gap-6 mt-12">
            {/* Bouton précédent */}
            <button
              onClick={() => setCurrentIndex((prev) => (prev - 1 + Math.ceil(testimonials.length / visibleCount)) % Math.ceil(testimonials.length / visibleCount))}
              className="p-3 rounded-full bg-white shadow-lg hover:shadow-xl transition-all duration-300 hover:bg-green-50 border border-green-200 group"
            >
              <svg className="w-5 h-5 text-green-600 group-hover:text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Indicateurs */}
            <div className="flex gap-2">
              {[...Array(Math.ceil(testimonials.length / visibleCount))].map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    currentIndex === index 
                      ? 'bg-green-600 w-8' 
                      : 'bg-green-300 hover:bg-green-400'
                  }`}
                />
              ))}
            </div>

            {/* Bouton suivant */}
            <button
              onClick={() => setCurrentIndex((prev) => (prev + 1) % Math.ceil(testimonials.length / visibleCount))}
              className="p-3 rounded-full bg-white shadow-lg hover:shadow-xl transition-all duration-300 hover:bg-green-50 border border-green-200 group"
            >
              <svg className="w-5 h-5 text-green-600 group-hover:text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Timer visuel */}
          <div className="flex justify-center mt-6">
            <motion.div
              className="h-1 bg-green-600 rounded-full"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 7, ease: "linear" }}
              key={currentIndex}
            />
          </div>
        </div>

        {/* Stats de confiance */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-12 border-t border-green-200"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          {[
            { number: '500+', label: 'Clients Satisfaits', icon: '😊' },
            { number: '98%', label: 'Taux de Recommandation', icon: '⭐' },
            { number: '4.9/5', label: 'Note Moyenne', icon: '🏆' },
            { number: '24h', label: 'Support Réactif', icon: '⚡' }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              className="text-center"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className="text-2xl font-bold text-green-600 mb-1">{stat.number}</div>
              <div className="text-gray-600 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await productsAPI.getAll();
        setProducts(response.data.data);
      } catch (error) {
        console.error('Erreur chargement produits:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const values = [
    {
      icon: '🌿',
      title: 'Agriculture Durable',
      description: 'Des pratiques respectueuses de l\'environnement pour préserver nos terres et garantir une production responsable pour les générations futures.'
    },
    {
      icon: '🚀',
      title: 'Innovation Technologique',
      description: 'IoT, drones et data science au service d\'une agriculture de précision pour optimiser chaque étape de production.'
    },
    {
      icon: '🤝',
      title: 'Circuit Court',
      description: 'Du producteur au consommateur, en toute transparence. Réduction des intermédiaires pour une meilleure rémunération des agriculteurs.'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Nouvelle Hero Section */}
      <HeroSection />

      {/* Section Valeurs */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-4 text-gray-800">Nos Valeurs Fondamentales</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              L'innovation technologique au service d'une agriculture durable, responsable et respectueuse de l'environnement
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <ValueCard
                key={index}
                icon={value.icon}
                title={value.title}
                description={value.description}
                delay={index * 0.2}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Section Processus */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-4 text-gray-800">Notre Processus Innovant</h2>
            <p className="text-xl text-gray-600">De la graine à votre table, un parcours tracé, optimisé et transparent</p>
          </motion.div>

          <ProcessTimeline />
        </div>
      </section>

      {/* Section Produits */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-4 text-gray-800">Nos Produits d'Exception</h2>
            <p className="text-xl text-gray-600">Des produits frais, bio, traçables et riches en saveurs</p>
          </motion.div>

          {loading ? (
            <div className="text-center py-12">
              <motion.div
                className="inline-block w-12 h-12 border-4 border-green-600 border-t-transparent rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              />
              <p className="mt-4 text-gray-600">Chargement des produits...</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                {products.slice(0, 6).map((product, index) => (
                  <ProductCard key={product.id} product={product} index={index} />
                ))}
              </div>

              {products.length > 6 && (
                <div className="text-center">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Link 
                      href="/produits"
                      className="bg-green-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-green-700 transition-colors inline-flex items-center shadow-lg"
                    >
                      Voir tous nos produits
                      <span className="ml-2">→</span>
                    </Link>
                  </motion.div>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Section Traçabilité */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold mb-6 text-gray-800">Traçabilité Totale & Transparence</h2>
              <p className="text-lg text-gray-600 mb-6">
                Chaque produit Djolof Farm dispose d'un QR code unique qui vous permet de retracer 
                son histoire complète : du semis à la récolte, en passant par les conditions de culture.
              </p>
              <ul className="space-y-4 text-gray-600">
                <li className="flex items-center text-lg">
                  <span className="text-green-600 mr-3 text-xl">✓</span>
                  Origine géographique précise et certification bio
                </li>
                <li className="flex items-center text-lg">
                  <span className="text-green-600 mr-3 text-xl">✓</span>
                  Méthodes de culture utilisées et engagements qualité
                </li>
                <li className="flex items-center text-lg">
                  <span className="text-green-600 mr-3 text-xl">✓</span>
                  Date de récolte et conditions de conditionnement
                </li>
                <li className="flex items-center text-lg">
                  <span className="text-green-600 mr-3 text-xl">✓</span>
                  Analyse qualité complète et valeurs nutritionnelles
                </li>
              </ul>
            </motion.div>

            <QRAnimation />
          </div>
        </div>
      </section>

      {/* Section Témoignages */}
      <TestimonialsCarousel />

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-green-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.h2
            className="text-4xl font-bold mb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Prêt à découvrir l'agriculture du futur ?
          </motion.h2>
          <motion.p
            className="text-xl mb-8 max-w-2xl mx-auto text-green-100"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
          >
            Rejoignez la communauté Djolof Farm et accédez à des produits d'exception, 
            frais et 100% traçables
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link 
              href="/produits"
              className="bg-yellow-400 text-green-900 px-8 py-4 rounded-xl font-bold text-lg hover:bg-yellow-300 transition-colors shadow-lg"
            >
              Commander maintenant
            </Link>
            <Link 
              href="/contact"
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white hover:text-green-700 transition-colors"
            >
              Nous contacter
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}