import { useState, useEffect } from 'react';
import { ordersAPI } from '@/lib/api';

export const useUserDashboard = (userId) => {
  const [userStats, setUserStats] = useState({
    totalOrders: 0,
    totalSpent: 0,
    favoriteProduct: null,
    monthlyOrders: []
  });
  
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchUserData = async () => {
    if (!userId) return;
    
    try {
      setLoading(true);
      
      // Simuler des données pour la démo
      // En production, vous appelleriez votre API
      const mockOrders = [
        {
          id: 'CMD-001',
          date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
          status: 'delivered',
          total: 12500,
          items: [
            { name: 'Œufs Bio (12)', quantity: 2, price: 1200 },
            { name: 'Laitue Fraîche', quantity: 1, price: 800 }
          ]
        },
        {
          id: 'CMD-002',
          date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
          status: 'processing',
          total: 8500,
          items: [
            { name: 'Œufs Bio (12)', quantity: 1, price: 1200 },
            { name: 'Tomates Bio', quantity: 2, price: 1500 }
          ]
        },
        {
          id: 'CMD-003',
          date: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
          status: 'delivered',
          total: 21000,
          items: [
            { name: 'Œufs Bio (30)', quantity: 1, price: 2800 },
            { name: 'Panier Famille', quantity: 1, price: 7500 }
          ]
        }
      ];

      // Calculer les statistiques
      const totalOrders = mockOrders.length;
      const totalSpent = mockOrders.reduce((sum, order) => sum + order.total, 0);
      
      // Trouver le produit favori
      const productCount = {};
      mockOrders.forEach(order => {
        order.items.forEach(item => {
          productCount[item.name] = (productCount[item.name] || 0) + item.quantity;
        });
      });
      
      const favoriteProduct = Object.entries(productCount)
        .sort(([,a], [,b]) => b - a)[0]?.[0] || 'Œufs Bio';

      setUserStats({
        totalOrders,
        totalSpent,
        favoriteProduct,
        monthlyOrders: [
          { month: 'Jan', orders: 3, amount: 18500 },
          { month: 'Fév', orders: 5, amount: 32500 },
          { month: 'Mar', orders: 4, amount: 28000 },
          { month: 'Avr', orders: 6, amount: 42000 }
        ]
      });

      setRecentOrders(mockOrders);
      
    } catch (err) {
      setError('Erreur lors du chargement des données');
      console.error('Dashboard error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserData();
  }, [userId]);

  const refreshData = () => {
    fetchUserData();
  };

  return {
    userStats,
    recentOrders,
    loading,
    error,
    refreshData
  };
};