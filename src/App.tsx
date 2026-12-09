import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { InquiryProvider } from './context/InquiryContext';
import { ThemeProvider } from './context/ThemeContext';
import { MainLayout } from './layouts/MainLayout';
import { HomePage } from './pages/public/HomePage';
import { PhotoUploadPage } from './pages/photographer/PhotoUploadPage';
import { PhotographerDashboard } from './pages/photographer/PhotographerDashboard';
import { InquiriesPage } from './pages/photographer/InquiriesPage';
import { RequirePhotographer } from './components/common/RequirePhotographer';

const MapPage = React.lazy(() =>
  import('./pages/public/MapPage').then((module) => ({ default: module.MapPage }))
);

const MapPageFallback: React.FC = () => (
  <div className="mx-auto flex min-h-[60vh] max-w-6xl items-center justify-center px-4 text-xs text-muted sm:px-6">
    Térkép betöltése…
  </div>
);

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <InquiryProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<MainLayout />}>
                <Route index element={<HomePage />} />
                <Route
                  path="map"
                  element={
                    <React.Suspense fallback={<MapPageFallback />}>
                      <MapPage />
                    </React.Suspense>
                  }
                />

                {/* Felhasználói és fotós nézetek */}
                <Route path="profile" element={<PhotographerDashboard />} />
                <Route path="photographer/dashboard" element={<PhotographerDashboard />} />
                <Route
                  path="photographer/upload"
                  element={
                    <RequirePhotographer>
                      <PhotoUploadPage />
                    </RequirePhotographer>
                  }
                />
                <Route path="inquiries" element={<InquiriesPage />} />
                <Route path="photographer/inquiries" element={<InquiriesPage />} />

                {/* Ismeretlen útvonal átirányítása */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </InquiryProvider>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;
