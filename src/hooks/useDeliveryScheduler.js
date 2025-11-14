import { useState, useEffect } from 'react';

export const useDeliveryScheduler = () => {
  const [reservation, setReservation] = useState(null);
  const [availableDates, setAvailableDates] = useState([]);

  useEffect(() => {
    // Charger la réservation sauvegardée
    const saved = localStorage.getItem('deliveryReservation');
    if (saved) {
      setReservation(JSON.parse(saved));
    }
  }, []);

  const saveReservation = (newReservation) => {
    setReservation(newReservation);
    localStorage.setItem('deliveryReservation', JSON.stringify(newReservation));
  };

  const clearReservation = () => {
    setReservation(null);
    localStorage.removeItem('deliveryReservation');
  };

  return {
    reservation,
    saveReservation,
    clearReservation,
    availableDates
  };
};