'use client';

import AdminRoute from '@/components/AdminRoute';
import AdminLayout from '@/components/AdminLayout';

export default function AdminLayoutWrapper({ children }) {
  return (
    <AdminRoute>
      <AdminLayout>
        {children}
      </AdminLayout>
    </AdminRoute>
  );
}