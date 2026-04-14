// src/pages/Profile.tsx
import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Layout } from '../components/Layout';

export const Profile: React.FC = () => {
  const { user } = useAuth();

  return (
    <Layout>
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">الملف الشخصي</h1>
        <div className="space-y-4">
          <div className="border-b pb-3">
            <p className="text-gray-500 text-sm">الاسم</p>
            <p className="text-gray-800 font-medium">{user?.name}</p>
          </div>
          <div className="border-b pb-3">
            <p className="text-gray-500 text-sm">البريد الإلكتروني</p>
            <p className="text-gray-800 font-medium">{user?.email}</p>
          </div>
          <div className="border-b pb-3">
            <p className="text-gray-500 text-sm">رقم العضوية</p>
            <p className="text-gray-800 font-medium">{user?.id}</p>
          </div>
        </div>
      </div>
    </Layout>
  );
};