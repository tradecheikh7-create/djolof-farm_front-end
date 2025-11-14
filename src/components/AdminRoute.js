'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

export default function AdminRoute({ children }) {
  const router = useRouter();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading) {
      console.log('AdminRoute - User:', user); // DEBUG

      if (!user) {
        console.log('Pas d\'utilisateur, redirection vers /connexion');
        router.push('/connexion');
      } else if (user.role !== 'admin') {
        console.log('Utilisateur non admin, redirection vers /');
        router.push('/');
      }
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  if (!user || user.role !== 'admin') {
    return null;
  }

  console.log('AdminRoute - Affichage du contenu admin'); // DEBUG
  return children;
}