import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { MainLayout } from './layouts/MainLayout';
import { HomePage } from './pages/public/HomePage';
import { PhotoUploadPage } from './pages/photographer/PhotoUploadPage';
import { PhotographerDashboard } from './pages/photographer/PhotographerDashboard';
import { InquiriesPage } from './pages/photographer/InquiriesPage';
import { AdminDashboard } from './pages/admin/AdminDashboard';

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<MainLayout />}>
              <Route index element={<HomePage />} />
              
              {/* Fotós felület útvonalak */}
              <Route path="photographer/dashboard" element={<PhotographerDashboard />} />
              <Route path="photographer/upload" element={<PhotoUploadPage />} />
              <Route path="photographer/inquiries" element={<InquiriesPage />} />
              
              {/* Admin felület */}
              <Route path="admin" element={<AdminDashboard />} />

              {/* Ismeretlen útvonal átirányítása */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </AuthProvider>đ
    </ThemeProvider>
  );
};

export default App;
