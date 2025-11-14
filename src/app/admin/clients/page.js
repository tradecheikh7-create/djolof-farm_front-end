'use client';

import { useEffect, useState } from 'react';
import AdminRoute from '@/components/AdminRoute';
// Supprimer l'import AdminLayout car il est déjà dans AdminRoute
import api from '@/lib/api';

export default function AdminClientsPage() {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchClients();
  }, []);

  const fetchClients = async () => {
    try {
      const response = await api.get('/api/users');
      setClients(response.data.data);
    } catch (error) {
      console.error('Erreur chargement clients:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredClients = clients
    .filter(client => {
      if (filter === 'customer') return client.role === 'customer';
      if (filter === 'admin') return client.role === 'admin';
      return true;
    })
    .filter(client => {
      const search = searchTerm.toLowerCase();
      return (
        client.first_name?.toLowerCase().includes(search) ||
        client.last_name?.toLowerCase().includes(search) ||
        client.email?.toLowerCase().includes(search) ||
        client.phone?.includes(search)
      );
    });

  const getRoleBadge = (role) => {
    if (role === 'admin') {
      return <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-xs font-semibold">Admin</span>;
    }
    return <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-semibold">Client</span>;
  };

  return (
    <AdminRoute>
      {/* SUPPRIMER AdminLayout car il est déjà inclus dans AdminRoute */}
      <div>
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold">Gestion des clients</h1>
            <p className="text-gray-600 mt-1">{clients.length} utilisateur(s)</p>
          </div>
        </div>

        {/* Filtres et recherche */}
        <div className="bg-white rounded-lg shadow p-4 mb-6">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <input
                type="text"
                placeholder="Rechercher par nom, email ou téléphone..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full border rounded-lg px-4 py-2"
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setFilter('all')}
                className={`px-4 py-2 rounded-lg ${
                  filter === 'all' ? 'bg-green-600 text-white' : 'bg-gray-100'
                }`}
              >
                Tous
              </button>
              <button
                onClick={() => setFilter('customer')}
                className={`px-4 py-2 rounded-lg ${
                  filter === 'customer' ? 'bg-blue-600 text-white' : 'bg-gray-100'
                }`}
              >
                Clients
              </button>
              <button
                onClick={() => setFilter('admin')}
                className={`px-4 py-2 rounded-lg ${
                  filter === 'admin' ? 'bg-purple-600 text-white' : 'bg-gray-100'
                }`}
              >
                Admins
              </button>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
          </div>
        ) : filteredClients.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <p className="text-gray-500">Aucun client trouvé</p>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Client</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Contact</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Rôle</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Statut</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Inscription</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filteredClients.map(client => (
                  <tr key={client.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                          <span className="font-bold text-green-600">
                            {client.first_name?.[0]}{client.last_name?.[0]}
                          </span>
                        </div>
                        <div>
                          <p className="font-semibold">
                            {client.first_name} {client.last_name}
                          </p>
                          <p className="text-sm text-gray-600">{client.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      {client.phone || '-'}
                    </td>
                    <td className="px-6 py-4">
                      {getRoleBadge(client.role)}
                    </td>
                    <td className="px-6 py-4">
                      {client.is_verified ? (
                        <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">
                          Vérifié
                        </span>
                      ) : (
                        <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-semibold">
                          Non vérifié
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-sm">
                      {new Date(client.created_at).toLocaleDateString('fr-FR')}
                    </td>
                    <td className="px-6 py-4">
                      <button className="text-blue-600 hover:underline text-sm">
                        Voir détails
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-4 mt-8">
          <div className="bg-white rounded-lg shadow p-4">
            <p className="text-gray-600 text-sm">Total clients</p>
            <p className="text-2xl font-bold mt-1">
              {clients.filter(c => c.role === 'customer').length}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow p-4">
            <p className="text-gray-600 text-sm">Admins</p>
            <p className="text-2xl font-bold mt-1">
              {clients.filter(c => c.role === 'admin').length}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow p-4">
            <p className="text-gray-600 text-sm">Vérifiés</p>
            <p className="text-2xl font-bold mt-1 text-green-600">
              {clients.filter(c => c.is_verified).length}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow p-4">
            <p className="text-gray-600 text-sm">Nouveaux (7j)</p>
            <p className="text-2xl font-bold mt-1 text-blue-600">
              {clients.filter(c => {
                const created = new Date(c.created_at);
                const weekAgo = new Date();
                weekAgo.setDate(weekAgo.getDate() - 7);
                return created > weekAgo;
              }).length}
            </p>
          </div>
        </div>
      </div>
    </AdminRoute>
  );
}