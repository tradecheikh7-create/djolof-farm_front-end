'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { productsAPI, categoriesAPI } from '@/lib/api';

export default function EditProductPage() {
  const params = useParams();
  const router = useRouter();
  const isNew = params.slug === 'nouveau';
  
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    category_id: '',
    name: '',
    slug: '',
    description: '',
    price: '',
    unit: 'unité',
    stock_quantity: '',
    min_order_quantity: 1,
    lot_number: '',
    production_date: '',
    expiry_date: '',
    image_url: '',
    is_available: true,
    is_featured: false
  });

  useEffect(() => {
    fetchCategories();
    if (!isNew) {
      fetchProduct();
    }
  }, [params.slug]);

  const fetchCategories = async () => {
    try {
      const response = await categoriesAPI.getAll();
      setCategories(response.data.data);
    } catch (error) {
      console.error('Erreur chargement catégories:', error);
    }
  };

  const fetchProduct = async () => {
    try {
      const response = await productsAPI.getBySlug(params.slug);
      const product = response.data.data;
      setFormData({
        category_id: product.category_id || '',
        name: product.name || '',
        slug: product.slug || '',
        description: product.description || '',
        price: product.price || '',
        unit: product.unit || 'unité',
        stock_quantity: product.stock_quantity || '',
        min_order_quantity: product.min_order_quantity || 1,
        lot_number: product.lot_number || '',
        production_date: product.production_date || '',
        expiry_date: product.expiry_date || '',
        image_url: product.image_url || '',
        is_available: product.is_available,
        is_featured: product.is_featured || false
      });
    } catch (error) {
      console.error('Erreur chargement produit:', error);
      setError('Produit non trouvé');
    } finally {
      setLoading(false);
    }
  };

  const generateSlug = (name) => {
    return name
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  };

  const handleNameChange = (e) => {
    const name = e.target.value;
    setFormData({
      ...formData,
      name,
      slug: isNew ? generateSlug(name) : formData.slug
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSaving(true);

    try {
      const data = {
        ...formData,
        price: parseFloat(formData.price),
        stock_quantity: parseInt(formData.stock_quantity),
        min_order_quantity: parseInt(formData.min_order_quantity),
        category_id: parseInt(formData.category_id)
      };

      if (isNew) {
        await productsAPI.create(data);
      } else {
        await productsAPI.update(params.slug, data);
      }

      router.push('/admin/produits');
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors de l\'enregistrement');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl">
      <h1 className="text-3xl font-bold mb-8">
        {isNew ? 'Nouveau produit' : 'Modifier le produit'}
      </h1>

      {error && (
        <div className="bg-red-50 text-red-600 p-4 rounded-lg mb-6">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6 space-y-6">
        {/* Informations de base */}
        <div className="border-b pb-6">
          <h2 className="text-xl font-bold mb-4">Informations de base</h2>
          
          <div className="grid md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold mb-2">Nom du produit *</label>
              <input
                type="text"
                value={formData.name}
                onChange={handleNameChange}
                className="w-full border rounded-lg px-4 py-2"
                required
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold mb-2">Slug (URL) *</label>
              <input
                type="text"
                value={formData.slug}
                onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                className="w-full border rounded-lg px-4 py-2"
                required
              />
              <p className="text-xs text-gray-500 mt-1">
                URL: /produits/{formData.slug}
              </p>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold mb-2">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full border rounded-lg px-4 py-2"
                rows="4"
              ></textarea>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Catégorie *</label>
              <select
                value={formData.category_id}
                onChange={(e) => setFormData({ ...formData, category_id: e.target.value })}
                className="w-full border rounded-lg px-4 py-2"
                required
              >
                <option value="">Sélectionner une catégorie</option>
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Image URL</label>
              <input
                type="url"
                value={formData.image_url}
                onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                className="w-full border rounded-lg px-4 py-2"
                placeholder="https://..."
              />
            </div>
          </div>
        </div>

        {/* Prix et stock */}
        <div className="border-b pb-6">
          <h2 className="text-xl font-bold mb-4">Prix et stock</h2>
          
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-2">Prix (FCFA) *</label>
              <input
                type="number"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                className="w-full border rounded-lg px-4 py-2"
                required
                min="0"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Unité</label>
              <select
                value={formData.unit}
                onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                className="w-full border rounded-lg px-4 py-2"
              >
                <option value="unité">Unité</option>
                <option value="kg">Kilogramme (kg)</option>
                <option value="litre">Litre</option>
                <option value="boîte">Boîte</option>
                <option value="pièce">Pièce</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Stock disponible</label>
              <input
                type="number"
                value={formData.stock_quantity}
                onChange={(e) => setFormData({ ...formData, stock_quantity: e.target.value })}
                className="w-full border rounded-lg px-4 py-2"
                min="0"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Quantité minimum</label>
              <input
                type="number"
                value={formData.min_order_quantity}
                onChange={(e) => setFormData({ ...formData, min_order_quantity: e.target.value })}
                className="w-full border rounded-lg px-4 py-2"
                min="1"
              />
            </div>
          </div>
        </div>

        {/* Traçabilité */}
        <div className="border-b pb-6">
          <h2 className="text-xl font-bold mb-4">Traçabilité</h2>
          
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-2">Numéro de lot</label>
              <input
                type="text"
                value={formData.lot_number}
                onChange={(e) => setFormData({ ...formData, lot_number: e.target.value })}
                className="w-full border rounded-lg px-4 py-2"
                placeholder="LOT-2025-001"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Date de production</label>
              <input
                type="date"
                value={formData.production_date}
                onChange={(e) => setFormData({ ...formData, production_date: e.target.value })}
                className="w-full border rounded-lg px-4 py-2"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Date d'expiration</label>
              <input
                type="date"
                value={formData.expiry_date}
                onChange={(e) => setFormData({ ...formData, expiry_date: e.target.value })}
                className="w-full border rounded-lg px-4 py-2"
              />
            </div>
          </div>
        </div>

        {/* Options */}
        <div>
          <h2 className="text-xl font-bold mb-4">Options</h2>
          
          <div className="space-y-3">
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={formData.is_available}
                onChange={(e) => setFormData({ ...formData, is_available: e.target.checked })}
                className="w-5 h-5"
              />
              <span className="font-semibold">Produit disponible à la vente</span>
            </label>

            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={formData.is_featured}
                onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })}
                className="w-5 h-5"
              />
              <span className="font-semibold">Mettre en avant sur la page d'accueil</span>
            </label>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-4 pt-6 border-t">
          <button
            type="submit"
            disabled={saving}
            className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 disabled:bg-gray-400 font-semibold"
          >
            {saving ? 'Enregistrement...' : (isNew ? 'Créer le produit' : 'Enregistrer les modifications')}
          </button>
          <button
            type="button"
            onClick={() => router.push('/admin/produits')}
            className="border px-8 py-3 rounded-lg hover:bg-gray-50"
          >
            Annuler
          </button>
        </div>
      </form>
    </div>
  );
}