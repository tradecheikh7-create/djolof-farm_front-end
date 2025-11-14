'use client';

import { useEffect, useState } from 'react';
import AdminRoute from '@/components/AdminRoute';
// SUPPRIMER: import AdminLayout from '@/components/AdminLayout';
import { productsAPI, ordersAPI } from '@/lib/api';
import api from '@/lib/api';

export default function AdminStatsPage() {
  const [stats, setStats] = useState({
    totalRevenue: 0,
    totalOrders: 0,
    totalProducts: 0,
    totalCustomers: 0,
    revenueByMonth: [],
    ordersByStatus: [],
    topProducts: [],
    recentActivity: []
  });
  const [loading, setLoading] = useState(true);
  const [period, setPeriod] = useState('30'); // 7, 30, 90 jours

  useEffect(() => {
    fetchStats();
  }, [period]);

  const fetchStats = async () => {
    try {
      const [productsRes, ordersRes, usersRes] = await Promise.all([
        productsAPI.getAll(),
        ordersAPI.getAll(),
        api.get('/api/users')
      ]);

      const products = productsRes.data.data;
      const orders = ordersRes.data.data;
      const users = usersRes.data.data;

      // Calculer le CA total
      const totalRevenue = orders
        .filter(o => o.order_status === 'completed')
        .reduce((sum, o) => sum + parseFloat(o.total_amount), 0);

      // Grouper par mois
      const revenueByMonth = calculateRevenueByMonth(orders);

      // Commandes par statut
      const ordersByStatus = calculateOrdersByStatus(orders);

      // Produits les plus vendus
      const topProducts = calculateTopProducts(orders, products);

      // Activité récente
      const recentActivity = orders
        .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
        .slice(0, 10);

      setStats({
        totalRevenue,
        totalOrders: orders.length,
        totalProducts: products.length,
        totalCustomers: users.filter(u => u.role === 'customer').length,
        revenueByMonth,
        ordersByStatus,
        topProducts,
        recentActivity
      });
    } catch (error) {
      console.error('Erreur chargement stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateRevenueByMonth = (orders) => {
    const monthlyData = {};
    
    orders.forEach(order => {
      if (order.order_status === 'completed') {
        const date = new Date(order.created_at);
        const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
        
        if (!monthlyData[monthKey]) {
          monthlyData[monthKey] = 0;
        }
        monthlyData[monthKey] += parseFloat(order.total_amount);
      }
    });

    return Object.entries(monthlyData)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([month, revenue]) => ({
        month,
        revenue: Math.round(revenue)
      }));
  };

  const calculateOrdersByStatus = (orders) => {
    const statusCount = {
      pending: 0,
      confirmed: 0,
      preparing: 0,
      ready: 0,
      completed: 0,
      cancelled: 0
    };

    orders.forEach(order => {
      statusCount[order.order_status] = (statusCount[order.order_status] || 0) + 1;
    });

    return Object.entries(statusCount).map(([status, count]) => ({
      status,
      count
    }));
  };

  const calculateTopProducts = (orders, products) => {
    const productSales = {};

    orders.forEach(order => {
      if (order.items) {
        order.items.forEach(item => {
          if (!productSales[item.product_id]) {
            productSales[item.product_id] = {
              name: item.product_name,
              quantity: 0,
              revenue: 0
            };
          }
          productSales[item.product_id].quantity += item.quantity;
          productSales[item.product_id].revenue += parseFloat(item.subtotal);
        });
      }
    });

    return Object.values(productSales)
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 5);
  };

  const getStatusLabel = (status) => {
    const labels = {
      pending: 'En attente',
      confirmed: 'Confirmées',
      preparing: 'En préparation',
      ready: 'Prêtes',
      completed: 'Livrées',
      cancelled: 'Annulées'
    };
    return labels[status] || status;
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-800',
      confirmed: 'bg-blue-100 text-blue-800',
      preparing: 'bg-purple-100 text-purple-800',
      ready: 'bg-green-100 text-green-800',
      completed: 'bg-gray-100 text-gray-800',
      cancelled: 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  if (loading) {
    return (
      <AdminRoute>
        {/* SUPPRIMER AdminLayout ici aussi */}
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
        </div>
      </AdminRoute>
    );
  }

  return (
    <AdminRoute>
      {/* SUPPRIMER AdminLayout */}
      <div>
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Statistiques</h1>
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="border rounded-lg px-4 py-2"
          >
            <option value="7">7 derniers jours</option>
            <option value="30">30 derniers jours</option>
            <option value="90">90 derniers jours</option>
            <option value="365">Cette année</option>
          </select>
        </div>

        {/* KPIs Principaux */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-4xl">💰</span>
              <span className="text-green-600 text-sm font-semibold">+12%</span>
            </div>
            <p className="text-gray-600 text-sm">Chiffre d'affaires</p>
            <p className="text-3xl font-bold mt-2">
              {stats.totalRevenue.toLocaleString()} FCFA
            </p>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-4xl">📦</span>
              <span className="text-blue-600 text-sm font-semibold">+8%</span>
            </div>
            <p className="text-gray-600 text-sm">Commandes</p>
            <p className="text-3xl font-bold mt-2">{stats.totalOrders}</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-4xl">🌾</span>
            </div>
            <p className="text-gray-600 text-sm">Produits</p>
            <p className="text-3xl font-bold mt-2">{stats.totalProducts}</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-4xl">👥</span>
              <span className="text-purple-600 text-sm font-semibold">+15%</span>
            </div>
            <p className="text-gray-600 text-sm">Clients</p>
            <p className="text-3xl font-bold mt-2">{stats.totalCustomers}</p>
          </div>
        </div>

        {/* Graphiques */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          {/* CA par mois */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold mb-4">Évolution du CA</h2>
            <div className="space-y-3">
              {stats.revenueByMonth.map((data, index) => (
                <div key={index}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">
                      {new Date(data.month + '-01').toLocaleDateString('fr-FR', { 
                        month: 'long', 
                        year: 'numeric' 
                      })}
                    </span>
                    <span className="font-semibold">
                      {data.revenue.toLocaleString()} FCFA
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-green-600 h-2 rounded-full"
                      style={{
                        width: `${(data.revenue / Math.max(...stats.revenueByMonth.map(d => d.revenue))) * 100}%`
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Commandes par statut */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold mb-4">Commandes par statut</h2>
            <div className="space-y-3">
              {stats.ordersByStatus.map((data, index) => (
                <div key={index} className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(data.status)}`}>
                      {getStatusLabel(data.status)}
                    </span>
                  </div>
                  <span className="text-2xl font-bold">{data.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Top produits */}
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <h2 className="text-xl font-bold mb-4">Top 5 produits</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">#</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Produit</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Quantité vendue</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">CA généré</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {stats.topProducts.map((product, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-bold">{index + 1}</td>
                    <td className="px-6 py-4 font-semibold">{product.name}</td>
                    <td className="px-6 py-4">{product.quantity}</td>
                    <td className="px-6 py-4 font-bold text-green-600">
                      {Math.round(product.revenue).toLocaleString()} FCFA
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Activité récente */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold mb-4">Activité récente</h2>
          <div className="space-y-4">
            {stats.recentActivity.map((order, index) => (
              <div key={index} className="flex justify-between items-center border-b pb-4 last:border-b-0">
                <div>
                  <p className="font-semibold">{order.customer_name}</p>
                  <p className="text-sm text-gray-600">
                    {new Date(order.created_at).toLocaleString('fr-FR')}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-green-600">
                    {order.total_amount.toLocaleString()} FCFA
                  </p>
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusColor(order.order_status)}`}>
                    {getStatusLabel(order.order_status)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminRoute>
  );
}