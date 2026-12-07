import React from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from '../components/common/Navbar';
import { BottomNav } from '../components/common/BottomNav';
import { Aperture } from 'lucide-react';

export const MainLayout: React.FC = () => {
  return (
    <div className="flex min-h-screen flex-col bg-paper pb-14 text-ink transition-colors">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-[11px] text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex items-center gap-2">
            <Aperture className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>PhotoMatch © 2026</span>
          </div>
          <p>Fotósoknak, cégeknek és magánszemélyeknek.</p>
        </div>
      </footer>
      <BottomNav />
    </div>
  );
};
