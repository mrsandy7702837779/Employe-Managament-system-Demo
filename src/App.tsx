import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/common/Header';
import { ToastContainer } from './components/common/Toast';
import { LandingPage } from './components/landing/LandingPage';
import { PortalSelector } from './components/landing/PortalSelector';
import { FaceAuthDemo } from './components/face-auth/FaceAuthDemo';
import { AdminLayout } from './components/admin/AdminLayout';
import { EmployeeLayout } from './components/employee/EmployeeLayout';

const MainAppContent: React.FC = () => {
  const { viewPortal } = useApp();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-indigo-500 selection:text-white antialiased">
      <ToastContainer />
      <Header />

      <div className="flex-1 flex flex-col">
        {viewPortal === 'landing' && <LandingPage />}
        {viewPortal === 'select' && <PortalSelector />}
        {viewPortal === 'face-auth' && <FaceAuthDemo />}
        {viewPortal === 'admin' && <AdminLayout />}
        {viewPortal === 'employee' && <EmployeeLayout />}
      </div>
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainAppContent />
    </AppProvider>
  );
}
