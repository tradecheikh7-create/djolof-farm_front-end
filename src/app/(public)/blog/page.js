'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState('tous');

  // Données des articles de blog
  const blogPosts = [
    {
      id: 1,
      title: "L'Agriculture 4.0 : Révolution Digitale au Sénégal",
      excerpt: "Découvrez comment les technologies IoT et l'IA transforment l'agriculture traditionnelle en une ferme intelligente et connectée.",
      image: "https://images.unsplash.com/photo-1586771107445-d3ca888129ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "innovation",
      readTime: "5 min",
      date: "15 Mars 2024",
      author: "Djolof Farm Team",
      slug: "agriculture-4-0-revolution-digitale-senegal"
    },
    {
      id: 2,
      title: "Les Bienfaits des Œufs Bio sur la Santé",
      excerpt: "Pourquoi choisir des œufs bio ? Différences nutritionnelles, impact sur la santé et conseils de consommation.",
      image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "nutrition",
      readTime: "4 min",
      date: "12 Mars 2024",
      author: "Dr. Aminata Diop",
      slug: "bienfaits-oeufs-bio-sante"
    },
    {
      id: 3,
      title: "Notre Engagement pour une Agriculture Durable",
      excerpt: "Comment Djolof Farm met en place des pratiques agricoles respectueuses de l'environnement et socialement responsables.",
      image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "durabilité",
      readTime: "6 min",
      date: "8 Mars 2024",
      author: "Jean Diop",
      slug: "engagement-agriculture-durable"
    },
    {
      id: 4,
      title: "Traçabilité Alimentaire : Pourquoi C'est Important ?",
      excerpt: "Comprendre l'importance de la traçabilité dans l'agroalimentaire et comment elle garantit la qualité de vos produits.",
      image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "qualité",
      readTime: "3 min",
      date: "5 Mars 2024",
      author: "Marie Ndiaye",
      slug: "tracabilite-alimentaire-importance"
    },
    {
      id: 5,
      title: "Recette : Omelette aux Légumes de Saison",
      excerpt: "Une délicieuse recette d'omelette healthy avec nos légumes bio frais. Simple, rapide et nutritive.",
      image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "recettes",
      readTime: "2 min",
      date: "1 Mars 2024",
      author: "Chef Fatou",
      slug: "recette-omelette-legumes-saison"
    },
    {
      id: 6,
      title: "L'Élevage en Plein Air : Le Choix du Bien-Être Animal",
      excerpt: "Découvrez notre approche éthique de l'élevage et son impact sur la qualité de nos produits.",
      image: "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "élevage",
      readTime: "4 min",
      date: "28 Février 2024",
      author: "Moussa Sow",
      slug: "elevage-plein-air-bien-etre-animal"
    }
  ];

  const categories = [
    { id: 'tous', name: 'Tous les articles', count: blogPosts.length },
    { id: 'innovation', name: 'Innovation', count: blogPosts.filter(post => post.category === 'innovation').length },
    { id: 'nutrition', name: 'Nutrition', count: blogPosts.filter(post => post.category === 'nutrition').length },
    { id: 'durabilité', name: 'Durabilité', count: blogPosts.filter(post => post.category === 'durabilité').length },
    { id: 'qualité', name: 'Qualité', count: blogPosts.filter(post => post.category === 'qualité').length },
    { id: 'recettes', name: 'Recettes', count: blogPosts.filter(post => post.category === 'recettes').length },
    { id: 'élevage', name: 'Élevage', count: blogPosts.filter(post => post.category === 'élevage').length }
  ];

  const filteredPosts = activeCategory === 'tous' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === activeCategory);

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-600 via-green-700 to-emerald-800 text-white py-20">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <motion.h1 
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Blog Djolof Farm
          </motion.h1>
          <motion.p 
            className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-green-100"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Découvrez l'actualité, les conseils et l'innovation agricole au Sénégal
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="flex flex-wrap gap-4 justify-center"
          >
            <Link 
              href="#articles"
              className="bg-white text-green-600 px-6 py-3 rounded-xl font-semibold hover:bg-green-50 transition-colors"
            >
              Explorer les articles
            </Link>
            <Link 
              href="/newsletter"
              className="bg-transparent border-2 border-white text-white px-6 py-3 rounded-xl font-semibold hover:bg-white hover:text-green-700 transition-colors"
            >
              S'abonner
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Catégories */}
      <section className="py-12 bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-3 rounded-2xl font-semibold transition-all duration-300 ${
                  activeCategory === category.id
                    ? 'bg-green-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.name}
                <span className="ml-2 text-sm opacity-80">
                  ({category.count})
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Articles */}
      <section id="articles" className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {activeCategory === 'tous' ? 'Tous les Articles' : `Articles ${categories.find(c => c.id === activeCategory)?.name}`}
            </h2>
            <p className="text-xl text-gray-600">
              Découvrez nos derniers contenus sur l'agriculture moderne et la nutrition
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post, index) => (
              <motion.article
                key={post.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <Link href={`/blog/${post.slug}`}>
                  <div className="relative overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-green-600 text-white px-3 py-1 rounded-full text-sm font-semibold capitalize">
                        {post.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                      <span>{post.date}</span>
                      <span>•</span>
                      <span>{post.readTime} de lecture</span>
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-green-600 transition-colors line-clamp-2">
                      {post.title}
                    </h3>

                    <p className="text-gray-600 mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>

                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">Par {post.author}</span>
                      <span className="text-green-600 font-semibold group-hover:translate-x-1 transition-transform duration-300">
                        Lire l'article →
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>

          {/* Newsletter */}
          <motion.div
            className="mt-16 bg-gradient-to-r from-green-600 to-green-700 rounded-3xl p-8 text-white text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-4">Restez Informé</h3>
            <p className="text-green-100 mb-6 max-w-2xl mx-auto">
              Recevez nos derniers articles, conseils nutritionnels et actualités sur l'agriculture durable directement dans votre boîte email.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Votre email"
                className="flex-1 px-4 py-3 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-300"
              />
              <button className="bg-yellow-400 text-green-900 px-6 py-3 rounded-xl font-semibold hover:bg-yellow-300 transition-colors">
                S'abonner
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}