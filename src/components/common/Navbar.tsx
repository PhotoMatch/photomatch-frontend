import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Camera, Compass, Plus, MessageSquare, Shield, LogOut, Menu, X, Sparkles, Sun, Moon } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';

export const Navbar: React.FC = () => {
  const { user, role, login, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-white/85 dark:bg-[#0c0d12]/85 backdrop-blur-xl border-b border-neutral-200/80 dark:border-white/[0.07] transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        
        {/* Logo - Finoman szögletes, modern arculat */}
        <Link to="/" className="flex items-center gap-2.5 text-neutral-900 dark:text-white font-bold text-lg tracking-tight group shrink-0">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 flex items-center justify-center text-white shadow-md shadow-rose-500/20 group-hover:scale-105 transition-transform duration-300">
            <Camera className="w-4 h-4" />
          </div>
          <span className="font-extrabold tracking-tight">
            Photo<span className="bg-gradient-to-r from-rose-500 to-amber-500 bg-clip-text text-transparent">Match</span>
          </span>
        </Link>

        {/* Fő navigáció - Enyhén lekerekített modern gombok (nem ovális kapszula) */}
        <nav className="hidden md:flex items-center gap-1.5 text-sm font-medium">
          <Link
            to="/"
            className={`px-3.5 py-1.5 rounded-lg flex items-center gap-2 transition-all duration-200 ${
              isActive('/') 
                ? 'text-neutral-900 dark:text-white bg-neutral-100 dark:bg-white/[0.1] font-semibold shadow-xs' 
                : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100/70 dark:text-neutral-400 dark:hover:text-white dark:hover:bg-white/[0.05]'
            }`}
          >
            <Compass className="w-4 h-4" />
            Felfedezés
          </Link>

          <Link
            to="/photographer/dashboard"
            className={`px-3.5 py-1.5 rounded-lg flex items-center gap-2 transition-all duration-200 ${
              isActive('/photographer/dashboard')
                ? 'text-neutral-900 dark:text-white bg-neutral-100 dark:bg-white/[0.1] font-semibold shadow-xs'
                : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100/70 dark:text-neutral-400 dark:hover:text-white dark:hover:bg-white/[0.05]'
            }`}
          >
            <Camera className="w-4 h-4" />
            Portfólió
          </Link>

          <Link
            to="/photographer/inquiries"
            className={`px-3.5 py-1.5 rounded-lg flex items-center gap-2 transition-all duration-200 relative ${
              isActive('/photographer/inquiries')
                ? 'text-neutral-900 dark:text-white bg-neutral-100 dark:bg-white/[0.1] font-semibold shadow-xs'
                : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100/70 dark:text-neutral-400 dark:hover:text-white dark:hover:bg-white/[0.05]'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            Ajánlatok
            <span className="w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white dark:ring-[#0c0d12]"></span>
          </Link>

          <Link
            to="/admin"
            className={`px-3.5 py-1.5 rounded-lg flex items-center gap-2 transition-all duration-200 ${
              isActive('/admin')
                ? 'text-neutral-900 dark:text-white bg-neutral-100 dark:bg-white/[0.1] font-semibold shadow-xs'
                : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100/70 dark:text-neutral-400 dark:hover:text-white dark:hover:bg-white/[0.05]'
            }`}
          >
            <Shield className="w-4 h-4" />
            Admin
          </Link>
        </nav>

        {/* Jobb oldali sáv: Tématoggle, Gyors feltöltés gomb, Szerepkör választó, Felhasználói avatar */}
        <div className="flex items-center gap-2.5">
          
          {/* Sötét / Világos mód választó gomb */}
          <button
            onClick={toggleTheme}
            type="button"
            title={theme === 'dark' ? 'Váltás világos módra' : 'Váltás sötét módra'}
            className="p-2 rounded-lg text-neutral-600 hover:text-neutral-900 bg-neutral-100/80 hover:bg-neutral-200/80 border border-neutral-200 dark:text-neutral-300 dark:hover:text-white dark:bg-white/[0.06] dark:hover:bg-white/[0.1] dark:border-white/[0.08] transition-all"
            aria-label="Téma váltása"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-400 transition-transform hover:rotate-45" />
            ) : (
              <Moon className="w-4 h-4 text-neutral-700 transition-transform hover:-rotate-12" />
            )}
          </button>

          {/* Feltöltés gomb (lekerekített téglalap, modern) */}
          <Link
            to="/photographer/upload"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 shadow-sm transition-all duration-200 active:scale-95"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            Feltöltés
          </Link>

          {/* Szerepkör gyorsváltó - Modern, enyhén lekerekített szegmentált vezérlő */}
          <div className="hidden xl:flex items-center p-1 rounded-lg bg-neutral-100 border border-neutral-200 dark:bg-white/[0.06] dark:border-white/[0.08] text-[11px] font-medium">
            <button
              onClick={() => login('PHOTOGRAPHER')}
              className={`px-2.5 py-1 rounded-md transition-all duration-200 ${
                role === 'PHOTOGRAPHER' 
                  ? 'bg-white text-neutral-900 font-semibold shadow-xs dark:bg-white dark:text-black' 
                  : 'text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white'
              }`}
            >
              Fotós
            </button>
            <button
              onClick={() => login('CLIENT')}
              className={`px-2.5 py-1 rounded-md transition-all duration-200 ${
                role === 'CLIENT' 
                  ? 'bg-white text-neutral-900 font-semibold shadow-xs dark:bg-white dark:text-black' 
                  : 'text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white'
              }`}
            >
              Megrendelő
            </button>
            <button
              onClick={() => login('ADMIN')}
              className={`px-2.5 py-1 rounded-md transition-all duration-200 ${
                role === 'ADMIN' 
                  ? 'bg-white text-neutral-900 font-semibold shadow-xs dark:bg-white dark:text-black' 
                  : 'text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white'
              }`}
            >
              Admin
            </button>
          </div>

          {/* Profil kártya */}
          {user ? (
            <div className="flex items-center gap-2 pl-2 border-l border-neutral-200 dark:border-white/[0.08]">
              <Link to="/photographer/dashboard" className="flex items-center gap-2 group">
                <div className="p-[1.5px] rounded-full bg-gradient-to-tr from-amber-400 via-rose-500 to-purple-600 group-hover:scale-105 transition-transform">
                  {user.avatarUrl ? (
                    <img
                      src={user.avatarUrl}
                      alt={user.name}
                      className="w-8 h-8 rounded-full object-cover border-2 border-white dark:border-[#0c0d12]"
                    />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-neutral-200 dark:bg-neutral-800 flex items-center justify-center text-neutral-600 dark:text-neutral-300 border-2 border-white dark:border-[#0c0d12]">
                      <Sparkles className="w-4 h-4" />
                    </div>
                  )}
                </div>
                <div className="hidden lg:block text-left">
                  <div className="text-xs font-semibold text-neutral-900 dark:text-white leading-tight group-hover:text-rose-500 transition-colors">
                    {user.name.split(' ')[0]}
                  </div>
                  <div className="text-[10px] text-neutral-500 dark:text-neutral-400 capitalize">
                    {user.role === 'PHOTOGRAPHER' ? 'Pro Fotós' : user.role === 'ADMIN' ? 'Admin' : 'Megrendelő'}
                  </div>
                </div>
              </Link>

              <button
                onClick={logout}
                title="Kijelentkezés"
                className="p-1.5 rounded-lg text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:text-white dark:hover:bg-white/[0.08] transition-colors"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => login('PHOTOGRAPHER')}
              className="text-xs px-3.5 py-1.5 rounded-lg bg-neutral-900 text-white font-semibold hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 transition-all shadow-sm"
            >
              Belépés
            </button>
          )}

          {/* Mobil menü gomb */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-neutral-700 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-white/[0.08] transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobil lenyíló menü */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-neutral-200 dark:border-white/[0.08] bg-white/95 dark:bg-[#0c0d12]/95 backdrop-blur-xl px-4 py-4 space-y-2">
          
          {/* Téma és gyors feltöltés mobilon */}
          <div className="flex items-center justify-between pb-3 mb-2 border-b border-neutral-200 dark:border-white/[0.08]">
            <span className="text-xs font-medium text-neutral-600 dark:text-neutral-400">Megjelenés:</span>
            <button
              onClick={toggleTheme}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold bg-neutral-100 dark:bg-white/[0.08] text-neutral-800 dark:text-neutral-200 border border-neutral-200 dark:border-white/[0.1]"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-400" /> Világos mód
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-neutral-600" /> Sötét mód
                </>
              )}
            </button>
          </div>

          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-neutral-700 hover:text-neutral-900 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:text-white dark:hover:bg-white/[0.06]"
          >
            <Compass className="w-4 h-4 text-rose-500" />
            Felfedezés
          </Link>
          <Link
            to="/photographer/dashboard"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-neutral-700 hover:text-neutral-900 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:text-white dark:hover:bg-white/[0.06]"
          >
            <Camera className="w-4 h-4 text-rose-500" />
            Portfóliókezelő
          </Link>
          <Link
            to="/photographer/upload"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-neutral-700 hover:text-neutral-900 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:text-white dark:hover:bg-white/[0.06]"
          >
            <Plus className="w-4 h-4 text-rose-500" />
            Új fotó feltöltése
          </Link>
          <Link
            to="/photographer/inquiries"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-neutral-700 hover:text-neutral-900 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:text-white dark:hover:bg-white/[0.06]"
          >
            <MessageSquare className="w-4 h-4 text-rose-500" />
            Ajánlatok
          </Link>
          <Link
            to="/admin"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-neutral-700 hover:text-neutral-900 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:text-white dark:hover:bg-white/[0.06]"
          >
            <Shield className="w-4 h-4 text-rose-500" />
            Adminisztráció
          </Link>

          {/* Szerepkör választó mobilon */}
          <div className="pt-3 border-t border-neutral-200 dark:border-white/[0.06] flex items-center justify-between text-xs">
            <span className="text-neutral-500 dark:text-neutral-400">Szerepkör:</span>
            <div className="flex gap-1">
              <button
                onClick={() => { login('PHOTOGRAPHER'); setMobileMenuOpen(false); }}
                className={`px-3 py-1 rounded-md ${role === 'PHOTOGRAPHER' ? 'bg-neutral-900 text-white dark:bg-white dark:text-black font-semibold' : 'text-neutral-600 dark:text-neutral-400'}`}
              >
                Fotós
              </button>
              <button
                onClick={() => { login('CLIENT'); setMobileMenuOpen(false); }}
                className={`px-3 py-1 rounded-md ${role === 'CLIENT' ? 'bg-neutral-900 text-white dark:bg-white dark:text-black font-semibold' : 'text-neutral-600 dark:text-neutral-400'}`}
              >
                Megrendelő
              </button>
              <button
                onClick={() => { login('ADMIN'); setMobileMenuOpen(false); }}
                className={`px-3 py-1 rounded-md ${role === 'ADMIN' ? 'bg-neutral-900 text-white dark:bg-white dark:text-black font-semibold' : 'text-neutral-600 dark:text-neutral-400'}`}
              >
                Admin
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
