// src/pages/Dashboard.tsx
import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Layout } from '../components/Layout';

export const Dashboard: React.FC = () => {
  const { user } = useAuth();

  return (
    <Layout>
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">لوحة التحكم</h1>
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <p className="text-green-800">
            مرحباً بك {user?.name}! هذه صفحة محمية.
          </p>
          <p className="text-gray-600 mt-2">
            أنت مسجل الدخول كـ: {user?.email}
          </p>
        </div>
      </div>
    </Layout>
  );
};