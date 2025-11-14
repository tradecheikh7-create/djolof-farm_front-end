'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';

const DeliveryScheduler = ({ isOpen, onClose, onConfirm }) => {
  const { user } = useAuth();
  const { getTotal } = useCart(); // ← CORRECTION : getTotal au lieu de getCartTotal
  
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [deliveryType, setDeliveryType] = useState('home'); // 'home' or 'pickup'
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [availableSlots, setAvailableSlots] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // Adresses sauvegardées de l'utilisateur
  const savedAddresses = user?.addresses || [
    { id: 1, name: "Domicile", address: "Dakar, Plateau" },
    { id: 2, name: "Bureau", address: "Dakar, Sacré Coeur" }
  ];

  // Générer les dates disponibles (7 prochains jours)
  const generateAvailableDates = () => {
    const dates = [];
    const today = new Date();
    
    for (let i = 0; i < 7; i++) {
      const date = new Date();
      date.setDate(today.getDate() + i);
      
      // Exclure les dimanches
      if (date.getDay() !== 0) {
        dates.push({
          value: date.toISOString().split('T')[0],
          label: date.toLocaleDateString('fr-FR', { 
            weekday: 'long', 
            day: 'numeric', 
            month: 'long' 
          }),
          isToday: i === 0
        });
      }
    }
    return dates;
  };

  const availableDates = generateAvailableDates();

  // Créneaux horaires disponibles
  const timeSlots = [
    { value: '08-10', label: '08h00 - 10h00', available: true },
    { value: '10-12', label: '10h00 - 12h00', available: true },
    { value: '12-14', label: '12h00 - 14h00', available: true },
    { value: '14-16', label: '14h00 - 16h00', available: true },
    { value: '16-18', label: '16h00 - 18h00', available: true },
    { value: '18-20', label: '18h00 - 20h00', available: true }
  ];

  // Points de retrait
  const pickupPoints = [
    {
      id: 1,
      name: "Ferme Djolof Farm - Dahra",
      address: "Route de Dahra, Ferme Principale",
      hours: "Lun-Sam: 8h-18h",
      coordinates: "14.6928° N, 17.4467° W"
    },
    {
      id: 2,
      name: "Boutique Marché Kermel",
      address: "Marché Kermel, Dakar Plateau",
      hours: "Lun-Sam: 7h-20h, Dim: 8h-14h",
      coordinates: "14.6695° N, 17.4265° W"
    },
    {
      id: 3,
      name: "Point Relais Sacré Cœur",
      address: "Sacré Cœur III, Dakar",
      hours: "Lun-Sam: 8h-19h",
      coordinates: "14.6939° N, 17.4539° W"
    },
    {
      id: 4,
      name: "Boutique Grand Yoff",
      address: "Grand Yoff, Rue 10",
      hours: "Lun-Sam: 7h-21h",
      coordinates: "14.7392° N, 17.4544° W"
    }
  ];

  // CORRECTION : Utiliser getTotal() au lieu de getCartTotal()
  const calculateDeliveryFee = () => {
    const cartTotal = getTotal(); // ← CORRECTION ICI
    
    if (deliveryType === 'pickup') return 0;
    if (cartTotal >= 10000) return 0; // Livraison gratuite au-dessus de 10.000 FCFA
    
    // Frais basés sur la zone (simplifié)
    if (deliveryAddress.includes('Dakar')) return 500;
    if (deliveryAddress.includes('Pikine') || deliveryAddress.includes('Guediawaye')) return 750;
    return 1000; // Autres zones
  };

  const deliveryFee = calculateDeliveryFee();

  // Simulation de vérification de disponibilité
  const checkAvailability = async (date, time) => {
    setIsLoading(true);
    // Simuler un appel API
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsLoading(false);
    return Math.random() > 0.2; // 80% de disponibilité
  };

  const handleDateSelect = async (date) => {
    setSelectedDate(date);
    setSelectedTime('');
    
    // Vérifier la disponibilité pour cette date
    const isAvailable = await checkAvailability(date, null);
    if (!isAvailable) {
      alert("Désolé, cette date n'est plus disponible. Veuillez choisir une autre date.");
    }
  };

  const handleConfirm = async () => {
    if (!selectedDate || !selectedTime || (deliveryType === 'home' && !deliveryAddress)) {
      alert("Veuillez compléter tous les champs obligatoires.");
      return;
    }

    const reservation = {
      date: selectedDate,
      time: selectedTime,
      type: deliveryType,
      address: deliveryType === 'home' ? deliveryAddress : null,
      pickupPoint: deliveryType === 'pickup' ? pickupPoints.find(p => p.id === parseInt(deliveryAddress)) : null,
      instructions: specialInstructions,
      fee: deliveryFee,
      timestamp: new Date().toISOString()
    };

    onConfirm(reservation);
  };

  const deliveryFeeInfo = deliveryFee === 0 ? "GRATUITE 🎉" : `${deliveryFee} FCFA`;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            className="fixed inset-0 bg-black/50 z-50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          
          {/* Modal de réservation */}
          <motion.div
            className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl max-h-[90vh] bg-white rounded-3xl shadow-2xl z-50 overflow-hidden"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
          >
            {/* En-tête */}
            <div className="bg-gradient-to-r from-green-600 to-green-700 text-white p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold">📅 Réservation de Livraison</h2>
                  <p className="text-green-100">Choisissez la date et l'horaire qui vous conviennent</p>
                </div>
                <button
                  onClick={onClose}
                  className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Contenu */}
            <div className="p-6 overflow-y-auto max-h-[60vh]">
              {/* Type de livraison */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Type de livraison
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setDeliveryType('home')}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      deliveryType === 'home'
                        ? 'border-green-500 bg-green-50 text-green-700'
                        : 'border-gray-200 hover:border-green-300'
                    }`}
                  >
                    <div className="text-center">
                      <div className="text-2xl mb-2">🏠</div>
                      <div className="font-semibold">Livraison à domicile</div>
                      <div className="text-sm text-gray-600 mt-1">Frais: {deliveryFeeInfo}</div>
                    </div>
                  </button>
                  
                  <button
                    onClick={() => setDeliveryType('pickup')}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      deliveryType === 'pickup'
                        ? 'border-green-500 bg-green-50 text-green-700'
                        : 'border-gray-200 hover:border-green-300'
                    }`}
                  >
                    <div className="text-center">
                      <div className="text-2xl mb-2">🏪</div>
                      <div className="font-semibold">Retrait en point relais</div>
                      <div className="text-sm text-gray-600 mt-1">GRATUIT</div>
                    </div>
                  </button>
                </div>
              </div>

              {/* Adresse de livraison */}
              {deliveryType === 'home' && (
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Adresse de livraison *
                  </label>
                  <select
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:border-green-500 focus:ring-2 focus:ring-green-200"
                  >
                    <option value="">Choisissez une adresse</option>
                    {savedAddresses.map((address) => (
                      <option key={address.id} value={address.address}>
                        {address.name} - {address.address}
                      </option>
                    ))}
                    <option value="new">➕ Ajouter une nouvelle adresse</option>
                  </select>
                  
                  {deliveryAddress === 'new' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="mt-3"
                    >
                      <input
                        type="text"
                        placeholder="Entrez votre adresse complète..."
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:border-green-500 focus:ring-2 focus:ring-green-200"
                        onChange={(e) => setDeliveryAddress(e.target.value)}
                      />
                    </motion.div>
                  )}
                </div>
              )}

              {/* Points de retrait */}
              {deliveryType === 'pickup' && (
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Point de retrait *
                  </label>
                  <div className="space-y-3">
                    {pickupPoints.map((point) => (
                      <label
                        key={point.id}
                        className={`flex items-start p-4 border-2 rounded-xl cursor-pointer transition-all ${
                          deliveryAddress === point.id.toString()
                            ? 'border-green-500 bg-green-50'
                            : 'border-gray-200 hover:border-green-300'
                        }`}
                      >
                        <input
                          type="radio"
                          name="pickupPoint"
                          value={point.id}
                          checked={deliveryAddress === point.id.toString()}
                          onChange={(e) => setDeliveryAddress(e.target.value)}
                          className="mt-1 mr-3 text-green-600 focus:ring-green-500"
                        />
                        <div className="flex-1">
                          <div className="font-semibold text-gray-900">{point.name}</div>
                          <div className="text-sm text-gray-600 mt-1">{point.address}</div>
                          <div className="text-xs text-gray-500 mt-1">{point.hours}</div>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Sélection de la date */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Date de livraison *
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {availableDates.map((date) => (
                    <button
                      key={date.value}
                      onClick={() => handleDateSelect(date.value)}
                      className={`p-3 rounded-lg border-2 text-sm transition-all ${
                        selectedDate === date.value
                          ? 'border-green-500 bg-green-500 text-white'
                          : date.isToday
                          ? 'border-yellow-400 bg-yellow-50 text-gray-900'
                          : 'border-gray-200 hover:border-green-300'
                      }`}
                    >
                      <div className="font-semibold">
                        {date.isToday ? "Aujourd'hui" : date.label.split(' ')[0]}
                      </div>
                      <div className="text-xs opacity-80">
                        {date.label.split(' ').slice(1).join(' ')}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Sélection de l'horaire */}
              {selectedDate && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6"
                >
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Créneau horaire *
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {timeSlots.map((slot) => (
                      <button
                        key={slot.value}
                        onClick={() => setSelectedTime(slot.value)}
                        disabled={!slot.available}
                        className={`p-3 rounded-xl border-2 transition-all ${
                          selectedTime === slot.value
                            ? 'border-green-500 bg-green-500 text-white'
                            : slot.available
                            ? 'border-gray-200 hover:border-green-300'
                            : 'border-gray-100 bg-gray-50 text-gray-400 cursor-not-allowed'
                        }`}
                      >
                        <div className="font-semibold">{slot.label}</div>
                        {!slot.available && (
                          <div className="text-xs mt-1">Complet</div>
                        )}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Instructions spéciales */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Instructions spéciales (optionnel)
                </label>
                <textarea
                  value={specialInstructions}
                  onChange={(e) => setSpecialInstructions(e.target.value)}
                  placeholder="Porte code, étage, lieu de dépôt sécurisé, allergies alimentaires..."
                  rows="3"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:border-green-500 focus:ring-2 focus:ring-green-200 resize-none"
                />
              </div>

              {/* Récapitulatif des frais */}
              <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                <h4 className="font-semibold text-gray-900 mb-2">Récapitulatif</h4>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span>Type de livraison:</span>
                    <span className="font-semibold">
                      {deliveryType === 'home' ? 'Livraison à domicile' : 'Retrait point relais'}
                    </span>
                  </div>
                  {selectedDate && (
                    <div className="flex justify-between">
                      <span>Date:</span>
                      <span className="font-semibold">
                        {availableDates.find(d => d.value === selectedDate)?.label}
                      </span>
                    </div>
                  )}
                  {selectedTime && (
                    <div className="flex justify-between">
                      <span>Horaire:</span>
                      <span className="font-semibold">
                        {timeSlots.find(t => t.value === selectedTime)?.label}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between border-t border-gray-200 pt-2 mt-2">
                    <span>Frais de livraison:</span>
                    <span className={`font-bold ${deliveryFee === 0 ? 'text-green-600' : 'text-gray-900'}`}>
                      {deliveryFeeInfo}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="border-t border-gray-200 p-6 bg-white">
              <div className="flex gap-3">
                <button
                  onClick={onClose}
                  className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors font-semibold"
                >
                  Annuler
                </button>
                <button
                  onClick={handleConfirm}
                  disabled={isLoading || !selectedDate || !selectedTime || (deliveryType === 'home' && !deliveryAddress)}
                  className="flex-1 px-6 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-semibold flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Vérification...
                    </>
                  ) : (
                    <>
                      <span>✅</span>
                      Confirmer la réservation
                    </>
                  )}
                </button>
              </div>
              <p className="text-xs text-gray-500 text-center mt-3">
                Vous recevrez un SMS de confirmation avec les détails de livraison
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default DeliveryScheduler;