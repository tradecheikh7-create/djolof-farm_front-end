// src/app/(public)/traçabilité/page.js
'use client';

import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function TraceabilityPage() {
  const [qrCode, setQrCode] = useState('');
  const [productInfo, setProductInfo] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [scanStep, setScanStep] = useState(1); // 1: Scan, 2: Loading, 3: Result
  const fileInputRef = useRef(null);

  // Simulation des données de produit
  const productDatabase = {
    'DF2024EG001': {
      id: 'DF2024EG001',
      name: 'Œufs Bio Plein Air',
      category: 'Œufs',
      batch: 'B2024-03-15',
      productionDate: '2024-03-15',
      expirationDate: '2024-04-15',
      farm: 'Ferme Djolof - Keur Massar',
      farmer: 'Jean Diop',
      coordinates: { lat: 14.7645, lng: -17.3660 },
      quality: {
        freshness: 'Excellent',
        size: 'Moyen',
        weight: '60g moyenne',
        certification: 'Bio Certifié'
      },
      journey: [
        { date: '2024-03-15', step: 'Ponte', location: 'Poulailler A', description: 'Œufs pondus naturellement' },
        { date: '2024-03-15', step: 'Collecte', location: 'Centre de tri', description: 'Collecte manuelle' },
        { date: '2024-03-16', step: 'Nettoyage', location: 'Unité de traitement', description: 'Nettoyage écologique' },
        { date: '2024-03-16', step: 'Contrôle Qualité', location: 'Labo qualité', description: 'Contrôle rigoureux' },
        { date: '2024-03-17', step: 'Conditionnement', location: 'Usine packaging', description: 'Emballage biodégradable' },
        { date: '2024-03-18', step: 'Expédition', location: 'Plateforme logistique', description: 'Prêt pour livraison' }
      ],
      sustainability: {
        waterSaved: '15L',
        co2Reduced: '2.3kg',
        treesProtected: '3'
      }
    },
    'DF2024LT002': {
      id: 'DF2024LT002',
      name: 'Lait Frais Bio',
      category: 'Laitier',
      batch: 'B2024-03-14',
      productionDate: '2024-03-14',
      expirationDate: '2024-03-21',
      farm: 'Ferme Djolof - Sangalkam',
      farmer: 'Aminata Sow',
      coordinates: { lat: 14.7833, lng: -17.3333 },
      quality: {
        freshness: 'Excellent',
        fatContent: '3.8%',
        pasteurization: 'Basse température',
        certification: 'Bio Certifié'
      },
      journey: [
        { date: '2024-03-14', step: 'Traite', location: 'Étable B', description: 'Traite matinale' },
        { date: '2024-03-14', step: 'Filtration', location: 'Unité laitière', description: 'Filtration naturelle' },
        { date: '2024-03-14', step: 'Pasteurisation', location: 'Unité de traitement', description: 'Pasteurisation douce' },
        { date: '2024-03-15', step: 'Contrôle Qualité', location: 'Labo qualité', description: 'Analyse complète' },
        { date: '2024-03-15', step: 'Conditionnement', location: 'Usine packaging', description: 'Bouteilles verre' },
        { date: '2024-03-16', step: 'Expédition', location: 'Plateforme logistique', description: 'Chaîne du froid' }
      ],
      sustainability: {
        waterSaved: '25L',
        co2Reduced: '1.8kg',
        treesProtected: '2'
      }
    }
  };

  const handleScan = async (code = null) => {
    const scanCode = code || qrCode;
    
    if (!scanCode) {
      alert('Veuillez entrer un code QR ou scanner un produit');
      return;
    }

    setIsLoading(true);
    setScanStep(2);

    // Simulation du temps de chargement
    await new Promise(resolve => setTimeout(resolve, 2000));

    const product = productDatabase[scanCode];
    
    if (product) {
      setProductInfo(product);
      setScanStep(3);
    } else {
      alert('Produit non trouvé. Vérifiez le code QR.');
      setScanStep(1);
    }
    
    setIsLoading(false);
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      // Simulation de l'upload et scan
      setQrCode('DF2024EG001');
      handleScan('DF2024EG001');
    }
  };

  const resetScan = () => {
    setQrCode('');
    setProductInfo(null);
    setScanStep(1);
  };

  const ScanAnimation = () => (
    <div className="relative w-64 h-64 mx-auto bg-gray-100 rounded-2xl p-6">
      <motion.div
        className="w-48 h-48 mx-auto bg-white rounded-xl border-4 border-green-500 flex items-center justify-center"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="grid grid-cols-4 gap-2 w-32 h-32">
          {Array.from({ length: 16 }).map((_, i) => (
            <div
              key={i}
              className={`rounded-sm ${
                i % 4 === 0 || i % 5 === 0 ? 'bg-green-600' : 'bg-green-200'
              }`}
            />
          ))}
        </div>
      </motion.div>
      
      <motion.div
        className="absolute left-0 right-0 h-1 bg-green-500 rounded-full shadow-lg"
        initial={{ top: '20%' }}
        animate={{ top: '80%' }}
        transition={{
          duration: 2,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut"
        }}
      />
    </div>
  );

  const LoadingAnimation = () => (
    <motion.div
      className="text-center py-12"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        className="w-20 h-20 border-4 border-green-500 border-t-transparent rounded-full mx-auto mb-6"
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
      />
      <h3 className="text-xl font-semibold text-gray-800 mb-2">Analyse en cours...</h3>
      <p className="text-gray-600">Tracabilité du produit en cours de vérification</p>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white pt-20">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-600 via-green-700 to-emerald-800 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute top-10 right-10 text-8xl opacity-20">🔍</div>
        <div className="absolute bottom-10 left-10 text-8xl opacity-20">📱</div>
        
        <div className="relative max-w-6xl mx-auto px-4 text-center">
          <motion.h1 
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Traçabilité Totale
          </motion.h1>
          <motion.p 
            className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-green-100"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Scannez, découvrez, faites confiance. Chaque produit a son histoire
          </motion.p>
        </div>
      </section>

      {/* Scanner Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Scanner un Produit
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Utilisez votre appareil photo pour scanner le QR code ou entrez manuellement le code du produit
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Scanner Interface */}
            <motion.div
              className="bg-gray-50 rounded-3xl p-8 border-2 border-dashed border-green-200"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              {scanStep === 1 && (
                <>
                  <ScanAnimation />
                  <div className="mt-8 space-y-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-3">
                        Ou entrez le code manuellement
                      </label>
                      <input
                        type="text"
                        value={qrCode}
                        onChange={(e) => setQrCode(e.target.value.toUpperCase())}
                        placeholder="Ex: DF2024EG001"
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all duration-200 text-center font-mono"
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <button
                        onClick={() => fileInputRef.current?.click()}
                        className="flex items-center justify-center gap-2 bg-white text-green-700 px-4 py-3 rounded-xl border border-green-200 hover:bg-green-50 transition-colors font-semibold"
                      >
                        <span>📷</span>
                        Scanner
                      </button>
                      <button
                        onClick={() => handleScan()}
                        className="bg-green-600 text-white px-4 py-3 rounded-xl hover:bg-green-700 transition-colors font-semibold"
                      >
                        Vérifier
                      </button>
                    </div>

                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleFileUpload}
                      accept="image/*"
                      className="hidden"
                    />
                  </div>
                </>
              )}

              {scanStep === 2 && <LoadingAnimation />}

              {scanStep === 3 && productInfo && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="text-center"
                >
                  <div className="w-20 h-20 bg-green-100 rounded-2xl flex items-center justify-center text-3xl mb-4 mx-auto">
                    ✅
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">
                    Produit Authentifié !
                  </h3>
                  <p className="text-gray-600 mb-6">
                    {productInfo.name} - Lot {productInfo.batch}
                  </p>
                  <button
                    onClick={resetScan}
                    className="bg-green-600 text-white px-6 py-3 rounded-xl hover:bg-green-700 transition-colors font-semibold"
                  >
                    Scanner un autre produit
                  </button>
                </motion.div>
              )}
            </motion.div>

            {/* Instructions */}
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              {[
                {
                  icon: '🔍',
                  title: 'Localisez le QR Code',
                  description: 'Trouvez le code QR unique sur l\'emballage de votre produit Djolof Farm'
                },
                {
                  icon: '📱',
                  title: 'Scannez avec votre mobile',
                  description: 'Utilisez l\'appareil photo de votre smartphone pour scanner le code'
                },
                {
                  icon: '🌱',
                  title: 'Découvrez l\'histoire',
                  description: 'Accédez à l\'histoire complète de votre produit, de la ferme à votre table'
                },
                {
                  icon: '✅',
                  title: 'Authentifiez',
                  description: 'Vérifiez l\'authenticité et la qualité de votre produit bio'
                }
              ].map((step, index) => (
                <motion.div
                  key={step.title}
                  className="flex items-start gap-4 p-4 bg-white rounded-2xl border border-gray-200 hover:border-green-300 transition-all duration-300"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ x: 5 }}
                >
                  <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center text-xl flex-shrink-0">
                    {step.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">{step.title}</h4>
                    <p className="text-gray-600 text-sm">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Product Information */}
      {productInfo && scanStep === 3 && (
        <motion.section
          className="py-16 bg-gray-50"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="max-w-6xl mx-auto px-4">
            {/* En-tête du produit */}
            <div className="bg-white rounded-3xl shadow-lg p-8 mb-8">
              <div className="flex flex-col lg:flex-row gap-8 items-start">
                <div className="flex-1">
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">{productInfo.name}</h2>
                  <div className="flex flex-wrap gap-4 mb-4">
                    <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                      {productInfo.category}
                    </span>
                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                      Lot {productInfo.batch}
                    </span>
                    <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-medium">
                      {productInfo.quality.certification}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-4">
                    Produit avec soin à la <strong>{productInfo.farm}</strong> par <strong>{productInfo.farmer}</strong>
                  </p>
                </div>
                <div className="bg-green-50 rounded-2xl p-6 text-center">
                  <div className="text-2xl font-bold text-green-600 mb-2">ID Produit</div>
                  <div className="text-xl font-mono font-bold text-gray-800">{productInfo.id}</div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Informations de base */}
              <motion.div
                className="bg-white rounded-2xl p-6 shadow-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <span>📅</span>
                  Dates Clés
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center pb-2 border-b border-gray-100">
                    <span className="text-gray-600">Production</span>
                    <span className="font-semibold">{productInfo.productionDate}</span>
                  </div>
                  <div className="flex justify-between items-center pb-2 border-b border-gray-100">
                    <span className="text-gray-600">Expiration</span>
                    <span className="font-semibold text-green-600">{productInfo.expirationDate}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Ferme</span>
                    <span className="font-semibold text-right">{productInfo.farm}</span>
                  </div>
                </div>
              </motion.div>

              {/* Qualité */}
              <motion.div
                className="bg-white rounded-2xl p-6 shadow-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <span>⭐</span>
                  Qualité & Certification
                </h3>
                <div className="space-y-3">
                  {Object.entries(productInfo.quality).map(([key, value]) => (
                    <div key={key} className="flex justify-between items-center pb-2 border-b border-gray-100">
                      <span className="text-gray-600 capitalize">{key}</span>
                      <span className="font-semibold text-green-600">{value}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Impact Environnemental */}
              <motion.div
                className="bg-white rounded-2xl p-6 shadow-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <span>🌍</span>
                  Impact Positif
                </h3>
                <div className="space-y-4">
                  {Object.entries(productInfo.sustainability).map(([key, value]) => (
                    <div key={key} className="text-center">
                      <div className="text-2xl font-bold text-green-600 mb-1">{value}</div>
                      <div className="text-sm text-gray-600 capitalize">
                        {key.replace(/([A-Z])/g, ' $1').trim()}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Parcours du produit */}
            <motion.div
              className="bg-white rounded-2xl p-8 shadow-lg mt-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <span>🛣️</span>
                Parcours du Produit
              </h3>
              <div className="relative">
                {/* Ligne de temps */}
                <div className="absolute left-8 top-0 bottom-0 w-1 bg-green-200"></div>
                
                <div className="space-y-6">
                  {productInfo.journey.map((step, index) => (
                    <motion.div
                      key={index}
                      className="flex items-start gap-6"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + index * 0.1 }}
                    >
                      <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center text-white font-bold text-lg relative z-10 flex-shrink-0">
                        {index + 1}
                      </div>
                      <div className="flex-1 bg-green-50 rounded-2xl p-6 border border-green-200">
                        <div className="flex flex-wrap gap-4 mb-2">
                          <span className="font-semibold text-green-800">{step.step}</span>
                          <span className="text-gray-500">{step.date}</span>
                        </div>
                        <p className="text-gray-700 mb-2">{step.description}</p>
                        <p className="text-sm text-gray-500">📍 {step.location}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </motion.section>
      )}

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-green-600 to-green-700 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.h2
            className="text-3xl md:text-4xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            La Transparence, Notre Engagement
          </motion.h2>
          <motion.p
            className="text-xl mb-8 text-green-100"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
          >
            Chez Djolof Farm, nous croyons que chaque consommateur mérite de connaître l'origine réelle de ses produits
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
              className="bg-white text-green-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-green-50 transition-colors shadow-lg"
            >
              Découvrir nos produits
            </Link>
            <Link 
              href="/a-propos"
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white hover:text-green-700 transition-colors"
            >
              Notre histoire
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}