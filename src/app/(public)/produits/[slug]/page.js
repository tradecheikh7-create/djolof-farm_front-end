'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { productsAPI } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [addingToCart, setAddingToCart] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await productsAPI.getBySlug(params.slug);
        setProduct(response.data.data);
      } catch (error) {
        console.error('Erreur chargement produit:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [params.slug]);

  const handleAddToCart = async () => {
    if (!user) {
      router.push('/connexion');
      return;
    }

    setAddingToCart(true);
    
    try {
      await addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image_url,
        slug: product.slug,
        quantity: quantity
      });
      
      // Feedback visuel (vous pouvez ajouter un toast ici)
      console.log('Produit ajouté au panier !');
      
      // Optionnel : Rediriger vers le panier après ajout
      // router.push('/panier');
      
    } catch (error) {
      console.error('Erreur ajout panier:', error);
      alert('Erreur lors de l\'ajout au panier');
    } finally {
      setAddingToCart(false);
    }
  };

  const handleBuyNow = async () => {
    if (!user) {
      router.push('/connexion');
      return;
    }

    setAddingToCart(true);
    
    try {
      await addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image_url,
        slug: product.slug,
        quantity: quantity
      });
      
      // Rediriger directement vers le panier
      router.push('/panier');
      
    } catch (error) {
      console.error('Erreur ajout panier:', error);
      alert('Erreur lors de l\'ajout au panier');
    } finally {
      setAddingToCart(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="w-16 h-16 border-4 border-green-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement du produit...</p>
        </motion.div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <div className="text-6xl mb-4">😞</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Produit non trouvé</h1>
          <p className="text-gray-600 mb-6">Le produit que vous recherchez n'existe pas.</p>
          <Link 
            href="/produits"
            className="bg-green-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors"
          >
            Retour aux produits
          </Link>
        </motion.div>
      </div>
    );
  }

  // Images simulées (remplacez par vos vraies images)
  const productImages = [
    product.image_url || 'https://images.unsplash.com/photo-1542838132-92c53300491e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1566842600170-0bea8e6a81d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Link href="/" className="hover:text-green-600 transition-colors">Accueil</Link>
            <span>›</span>
            <Link href="/produits" className="hover:text-green-600 transition-colors">Produits</Link>
            <span>›</span>
            <span className="text-gray-900 font-medium">{product.name}</span>
          </div>
        </div>
      </nav>

      {/* Produit */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Galerie d'images */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="space-y-4">
                {/* Image principale */}
                <div className="bg-white rounded-2xl p-4 shadow-lg">
                  <motion.img
                    key={activeImage}
                    src={productImages[activeImage]}
                    alt={product.name}
                    className="w-full h-96 object-cover rounded-xl"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
                
                {/* Miniatures */}
                <div className="flex gap-3">
                  {productImages.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setActiveImage(index)}
                      className={`flex-1 h-20 bg-white rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                        activeImage === index ? 'border-green-600' : 'border-gray-200'
                      }`}
                    >
                      <img
                        src={image}
                        alt={`${product.name} ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Informations produit */}
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {/* En-tête */}
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="bg-green-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    🌱 BIO
                  </span>
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                    🚜 LOCAL
                  </span>
                </div>
                <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                  {product.name}
                </h1>
                <p className="text-gray-600 text-lg leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Prix */}
              <div className="flex items-center gap-4">
                <span className="text-4xl font-bold text-green-600">
                  {parseInt(product.price).toLocaleString()} FCFA
                </span>
                {product.original_price && (
                  <span className="text-2xl text-gray-400 line-through">
                    {parseInt(product.original_price).toLocaleString()} FCFA
                  </span>
                )}
              </div>

              {/* Sélecteur quantité */}
              <div className="space-y-3">
                <label className="text-sm font-semibold text-gray-700">Quantité</label>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-gray-600 hover:bg-gray-200 transition-colors"
                  >
                    -
                  </button>
                  <span className="w-12 text-center text-lg font-semibold">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-gray-600 hover:bg-gray-200 transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-4 pt-6">
                <motion.button
                  onClick={handleAddToCart}
                  disabled={addingToCart}
                  className="flex-1 bg-green-600 text-white py-4 px-8 rounded-xl font-semibold hover:bg-green-700 transition-colors flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                  whileHover={{ scale: addingToCart ? 1 : 1.02 }}
                  whileTap={{ scale: addingToCart ? 1 : 0.98 }}
                >
                  {addingToCart ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Ajout...
                    </>
                  ) : (
                    <>
                      <span>🛒</span>
                      Ajouter au panier
                    </>
                  )}
                </motion.button>
                <motion.button
                  onClick={handleBuyNow}
                  disabled={addingToCart}
                  className="flex-1 border-2 border-green-600 text-green-600 py-4 px-8 rounded-xl font-semibold hover:bg-green-600 hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  whileHover={{ scale: addingToCart ? 1 : 1.02 }}
                  whileTap={{ scale: addingToCart ? 1 : 0.98 }}
                >
                  {addingToCart ? 'Ajout...' : 'Acheter maintenant'}
                </motion.button>
              </div>

              {/* Informations supplémentaires */}
              <div className="grid grid-cols-2 gap-6 pt-8 border-t border-gray-200">
                <div className="text-center">
                  <div className="text-2xl mb-2">🚚</div>
                  <p className="text-sm text-gray-600">Livraison gratuite</p>
                  <p className="text-xs text-gray-500">Dakar & environs</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl mb-2">🔒</div>
                  <p className="text-sm text-gray-600">Paiement sécurisé</p>
                  <p className="text-xs text-gray-500">100% traçable</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Section détails supplémentaires */}
          <motion.div
            className="mt-16 bg-white rounded-2xl shadow-lg p-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Détails du produit</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900">🌱 Caractéristiques</h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    Produit 100% biologique
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    Culture responsable
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    Sans pesticides
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    Fraîcheur garantie
                  </li>
                </ul>
              </div>
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900">📊 Informations nutritionnelles</h3>
                <div className="space-y-2 text-gray-600">
                  <div className="flex justify-between">
                    <span>Valeur énergétique</span>
                    <span className="font-semibold">XX kcal</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Protéines</span>
                    <span className="font-semibold">XX g</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Glucides</span>
                    <span className="font-semibold">XX g</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}