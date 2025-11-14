'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { productsAPI } from '@/lib/api';

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await productsAPI.getAll();
        setProducts(response.data.data);
      } catch (error) {
        console.error('Erreur chargement produits:', error);
        // En cas d'erreur, utiliser les produits fictifs
        setProducts(getFakeProducts());
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Produits fictifs détaillés pour Djolof Farm
  const getFakeProducts = () => [
    {
      id: 1,
      name: "Œufs Bio Fermiers",
      slug: "oeufs-bio-fermiers",
      description: "Œufs frais de poules élevées en plein air, nourries aux grains biologiques. Riches en oméga-3 et vitamines.",
      price: 1200,
      category: "eggs",
      image_url: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      stock: 50,
      rating: 4.8
    },
    {
      id: 2,
      name: "Lait Frais de Vache",
      slug: "lait-frais-vache",
      description: "Lait cru de vaches nourries à l'herbe fraîche, pasteurisé avec soin pour préserver tous les nutriments.",
      price: 1500,
      category: "dairy",
      image_url: "https://images.unsplash.com/photo-1563636619-e9143da7973b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      stock: 30,
      rating: 4.6
    },
    {
      id: 3,
      name: "Fromage Blanc Fermier",
      slug: "fromage-blanc-fermier",
      description: "Fromage blanc crémeux fabriqué artisanalement, parfait pour le petit déjeuner ou en cuisine.",
      price: 2500,
      category: "dairy",
      image_url: "https://images.unsplash.com/photo-1559561727-64b13a6b44c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      stock: 25,
      rating: 4.9
    },
    {
      id: 4,
      name: "Tomates Anciennes",
      slug: "tomates-anciennes",
      description: "Variétés anciennes de tomates cultivées en agroécologie, goût intense et texture ferme.",
      price: 800,
      category: "vegetables",
      image_url: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      stock: 40,
      rating: 4.7
    },
    {
      id: 5,
      name: "Carottes Nouvelles",
      slug: "carottes-nouvelles",
      description: "Carottes primeurs croquantes et sucrées, récoltées à maturité pour un goût exceptionnel.",
      price: 600,
      category: "vegetables",
      image_url: "https://images.unsplash.com/photo-1445282768818-728615cc910a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      stock: 35,
      rating: 4.5
    },
    {
      id: 6,
      name: "Salade Verte Bio",
      slug: "salade-verte-bio",
      description: "Salade fraîche cueillie du jour, croquante et pleine de fraîcheur. Idéale pour vos salades.",
      price: 500,
      category: "vegetables",
      image_url: "https://images.unsplash.com/photo-1540420773420-3366772f4999?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      stock: 20,
      rating: 4.4
    },
    {
      id: 7,
      name: "Mangues Kent Bio",
      slug: "mangues-kent-bio",
      description: "Mangues juteuses et sucrées de variété Kent, cultivées sans pesticides ni engrais chimiques.",
      price: 1500,
      category: "fruits",
      image_url: "https://images.unsplash.com/photo-1553279768-865429fa0078?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      stock: 15,
      rating: 4.9
    },
    {
      id: 8,
      name: "Bananes Plantains",
      slug: "bananes-plantains",
      description: "Bananes plantains parfaites pour la cuisson, riches en amidon et en saveurs.",
      price: 900,
      category: "fruits",
      image_url: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      stock: 28,
      rating: 4.6
    },
    {
      id: 9,
      name: "Yaourt Nature Bio",
      slug: "yaourt-nature-bio",
      description: "Yaourt fermier nature, riche en probiotiques, sans conservateurs ni additifs.",
      price: 1200,
      category: "dairy",
      image_url: "https://images.unsplash.com/photo-1567306301404-68b6f417a5e3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      stock: 22,
      rating: 4.7
    },
    {
      id: 10,
      name: "Oignons Nouveaux",
      slug: "oignons-nouveaux",
      description: "Oignons nouveaux frais, doux et parfumés, parfaits pour aromatiser vos plats.",
      price: 400,
      category: "vegetables",
      image_url: "https://images.unsplash.com/photo-1580201092671-c6bb6bac6d0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      stock: 45,
      rating: 4.3
    },
    {
      id: 11,
      name: "Piments Frais",
      slug: "piments-frais",
      description: "Piments locaux frais, de différents niveaux de piquant pour relever vos préparations.",
      price: 300,
      category: "vegetables",
      image_url: "https://images.unsplash.com/photo-1570194065650-2f276eef1c35?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      stock: 38,
      rating: 4.5
    },
    {
      id: 12,
      name: "Papayes Solo",
      slug: "papayes-solo",
      description: "Papayes Solo sucrées et parfumées, riches en vitamines et enzymes digestives.",
      price: 700,
      category: "fruits",
      image_url: "https://images.unsplash.com/photo-1618588507085-c79565432917?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      stock: 18,
      rating: 4.8
    }
  ];

  // Fonction pour obtenir une URL d'image sécurisée
  const getSafeImageUrl = (imageUrl) => {
    if (!imageUrl || imageUrl.trim() === '') {
      // Image par défaut si l'URL est vide
      return 'https://images.unsplash.com/photo-1449300079323-02e209d9d3a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';
    }
    return imageUrl;
  };

  // Catégories simulées
  const categories = [
    { id: 'all', name: 'Tous les produits', icon: '🌿', count: products.length },
    { id: 'eggs', name: 'Œufs Bio', icon: '🥚', count: products.filter(p => p.category === 'eggs').length },
    { id: 'dairy', name: 'Produits Laitiers', icon: '🥛', count: products.filter(p => p.category === 'dairy').length },
    { id: 'vegetables', name: 'Légumes', icon: '🥬', count: products.filter(p => p.category === 'vegetables').length },
    { id: 'fruits', name: 'Fruits', icon: '🍎', count: products.filter(p => p.category === 'fruits').length },
  ];

  // Filtrer les produits
  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || 
      product.category?.toLowerCase().includes(selectedCategory);
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description?.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Mettre à jour les compteurs de catégories
  useEffect(() => {
    categories.forEach(cat => {
      if (cat.id === 'all') {
        cat.count = products.length;
      } else {
        cat.count = products.filter(p => p.category === cat.id).length;
      }
    });
  }, [products]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-600 via-green-700 to-green-800 text-white py-24 overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <motion.h1 
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Nos Produits d'Exception
          </motion.h1>
          <motion.p 
            className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-green-100"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Découvrez notre sélection de produits bio, traçables et cultivés avec passion au Sénégal
          </motion.p>
          
          {/* Statistiques */}
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            {[
              { number: products.length, label: 'Produits Bio' },
              { number: categories.length - 1, label: 'Catégories' },
              { number: '100%', label: 'Traçables' },
              { number: '⭐ 4.7/5', label: 'Satisfaction' }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-yellow-400 mb-1">
                  {stat.number}
                </div>
                <div className="text-green-200 text-sm md:text-base">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Filtres et Recherche */}
      <section className="py-12 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            {/* Barre de recherche */}
            <motion.div 
              className="w-full lg:w-96"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              <div className="relative">
                <input
                  type="text"
                  placeholder="Rechercher un produit..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-3 pl-12 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all duration-200"
                />
                <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg">
                  🔍
                </span>
              </div>
            </motion.div>

            {/* Filtres par catégorie */}
            <motion.div 
              className="flex flex-wrap gap-3 justify-center"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-200 border ${
                    selectedCategory === category.id
                      ? 'bg-green-600 text-white shadow-lg border-green-600'
                      : 'bg-white text-gray-700 hover:bg-gray-50 border-gray-200'
                  }`}
                >
                  <span className="text-lg">{category.icon}</span>
                  <span className="text-sm font-medium whitespace-nowrap">{category.name}</span>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    selectedCategory === category.id 
                      ? 'bg-green-500 text-white' 
                      : 'bg-gray-100 text-gray-600'
                  }`}>
                    {category.count}
                  </span>
                </button>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section Produits */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          {/* En-tête avec compteur */}
          <motion.div 
            className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                {selectedCategory === 'all' ? 'Tous nos produits' : 
                 categories.find(c => c.id === selectedCategory)?.name}
              </h2>
              <p className="text-gray-600">
                {filteredProducts.length} produit{filteredProducts.length > 1 ? 's' : ''} disponible{filteredProducts.length > 1 ? 's' : ''}
                {searchTerm && ` pour "${searchTerm}"`}
              </p>
            </div>
            
            {/* Tri */}
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <span>Trier par :</span>
              <select className="border border-gray-200 rounded-lg px-3 py-2 focus:border-green-500 focus:ring-1 focus:ring-green-200">
                <option>Popularité</option>
                <option>Prix croissant</option>
                <option>Prix décroissant</option>
                <option>Nouveautés</option>
              </select>
            </div>
          </motion.div>

          {loading ? (
            // Loading State
            <div className="text-center py-20">
              <motion.div
                className="inline-block w-16 h-16 border-4 border-green-600 border-t-transparent rounded-full mb-4"
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              />
              <p className="text-gray-600 text-lg">Chargement de nos produits...</p>
            </div>
          ) : filteredProducts.length === 0 ? (
            // Empty State
            <motion.div 
              className="text-center py-20"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
            >
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Aucun produit trouvé</h3>
              <p className="text-gray-600 mb-6 max-w-md mx-auto">
                {searchTerm 
                  ? `Nous n'avons trouvé aucun produit correspondant à "${searchTerm}"`
                  : 'Aucun produit disponible dans cette catégorie pour le moment'
                }
              </p>
              {(searchTerm || selectedCategory !== 'all') && (
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedCategory('all');
                  }}
                  className="bg-green-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors"
                >
                  Voir tous les produits
                </button>
              )}
            </motion.div>
          ) : (
            // Grid des produits
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
              layout
            >
              <AnimatePresence>
                {filteredProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group cursor-pointer border border-gray-100"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    layout
                  >
                    <div className="relative overflow-hidden">
                      {/* Image avec fallback sécurisé */}
                      {getSafeImageUrl(product.image_url) ? (
                        <motion.img 
                          src={getSafeImageUrl(product.image_url)}
                          alt={product.name}
                          className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                          whileHover={{ scale: 1.05 }}
                        />
                      ) : (
                        <div className="w-full h-48 bg-gray-200 flex items-center justify-center">
                          <span className="text-gray-400 text-lg">🛒</span>
                        </div>
                      )}
                      
                      {/* Badge Bio */}
                      <div className="absolute top-4 left-4 bg-green-600 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                        <span>🌱</span>
                        <span>BIO</span>
                      </div>
                      
                      {/* Badge Stock */}
                      <div className={`absolute top-4 right-4 px-2 py-1 rounded-full text-xs font-semibold ${
                        product.stock > 10 
                          ? 'bg-green-100 text-green-800' 
                          : product.stock > 0
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {product.stock > 10 ? 'En stock' : product.stock > 0 ? 'Stock limité' : 'Rupture'}
                      </div>
                    </div>
                    
                    <div className="p-6">
                      <h3 className="text-xl font-semibold mb-2 text-gray-900 line-clamp-1">
                        {product.name}
                      </h3>
                      <p className="text-gray-600 mb-4 line-clamp-2 text-sm leading-relaxed">
                        {product.description}
                      </p>
                      
                      <div className="flex justify-between items-center mb-4">
                        <div>
                          <span className="text-2xl font-bold text-green-600">
                            {parseInt(product.price).toLocaleString()} FCFA
                          </span>
                          {product.originalPrice && (
                            <span className="text-sm text-gray-400 line-through ml-2">
                              {parseInt(product.originalPrice).toLocaleString()} FCFA
                            </span>
                          )}
                        </div>
                        <motion.div 
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <Link 
                            href={`/produits/${product.slug}`}
                            className="bg-green-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-green-700 transition-colors inline-flex items-center gap-2"
                          >
                            <span>Voir</span>
                            <span className="group-hover:translate-x-1 transition-transform">→</span>
                          </Link>
                        </motion.div>
                      </div>

                      {/* Info supplémentaire */}
                      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                        <div className="flex items-center gap-1 text-gray-500 text-sm">
                          <span>⭐</span>
                          <span>{product.rating}</span>
                        </div>
                        <div className="flex items-center gap-1 text-gray-500 text-sm">
                          <span>📦</span>
                          <span>{product.stock} unités</span>
                        </div>
                        <div className="flex items-center gap-1 text-gray-500 text-sm">
                          <span>🏷️</span>
                          <span className="capitalize">
                            {categories.find(c => c.id === product.category)?.name.replace('Produits ', '')}
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}

          {/* Pagination ou Load More */}
          {!loading && filteredProducts.length > 0 && (
            <motion.div 
              className="text-center mt-16"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <button className="bg-white border border-gray-200 text-gray-700 px-8 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-colors inline-flex items-center gap-2">
                <span>Charger plus de produits</span>
                <span>⬇️</span>
              </button>
            </motion.div>
          )}
        </div>
      </section>

      {/* Section Newsletter */}
      <section className="bg-green-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.h3 
            className="text-3xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Restez informé de nos nouveautés
          </motion.h3>
          <motion.p 
            className="text-green-100 mb-8 text-lg"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
          >
            Recevez en avant-première nos nouvelles récoltes et offres spéciales
          </motion.p>
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            viewport={{ once: true }}
          >
            <input 
              type="email" 
              placeholder="Votre email"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
            <button className="bg-yellow-400 text-green-900 px-6 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition-colors">
              S'abonner
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}