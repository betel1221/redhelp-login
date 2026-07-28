import React from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import BottomNav from './BottomNav';
import Header from './Header';
import { useAuth } from '../../context/AuthContext';
import ForcePasswordChangeModal from '../ui/ForcePasswordChangeModal';

export default function DashboardLayout() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen bg-background text-textPrimary flex flex-col relative pb-[70px]">
      <ForcePasswordChangeModal />
      
      <Header />
      
      <main className="flex-1 overflow-y-auto p-4 custom-scrollbar w-full">
        <Outlet />
      </main>
      
      <BottomNav />
    </div>
  );
}
