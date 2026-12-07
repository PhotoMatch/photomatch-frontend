import React from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from '../components/common/Navbar';
import { BottomNav } from '../components/common/BottomNav';
import { Camera, Heart, Sparkles } from 'lucide-react';

export const MainLayout: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#0c0d12] text-neutral-900 dark:text-neutral-100 selection:bg-rose-500 selection:text-white transition-colors duration-200 pb-16">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="border-t border-neutral-200 dark:border-white/[0.06] bg-white dark:bg-[#08090d] py-8 text-xs text-neutral-500 dark:text-neutral-400 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <div className="w-6 h-6 rounded-md bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 flex items-center justify-center text-white shadow-sm">
              <Camera className="w-3.5 h-3.5" />
            </div>
            <span className="font-semibold text-neutral-800 dark:text-neutral-200">PhotoMatch</span>
            <span className="text-neutral-400 dark:text-neutral-600">•</span>
            <span className="text-neutral-500 dark:text-neutral-400">Vizsgaremek 2026</span>
          </div>

          <div className="flex items-center gap-6 text-neutral-600 dark:text-neutral-400">
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" />
              EXIF & Portfólió Rendszer
            </span>
            <span className="flex items-center gap-1">
              Made with <Heart className="w-3 h-3 text-rose-500 fill-rose-500 mx-0.5" /> for photographers
            </span>
          </div>
        </div>
      </footer>
      <BottomNav />
    </div>
  );
};
