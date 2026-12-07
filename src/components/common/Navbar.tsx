import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Camera,
  ChevronDown,
  LogOut,
  User as UserIcon,
  Sun,
  Moon,
  Building2,
  Briefcase,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';

export const Navbar: React.FC = () => {
  const { user, role, login, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getRoleLabel = () => {
    if (role === 'PHOTOGRAPHER') return 'Fotós portfólió';
    if (role === 'COMPANY') return 'Céges fiók';
    if (role === 'CLIENT') return 'Magánszemély';
    return 'Vendég';
  };

  return (
    <header className="sticky top-0 z-50 bg-white/85 dark:bg-[#0c0d12]/85 backdrop-blur-xl border-b border-neutral-200/80 dark:border-white/[0.07] transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Bal oldal: Csak az alkalmazás logója és neve */}
        <Link
          to="/"
          className="flex items-center gap-2.5 text-neutral-900 dark:text-white font-bold text-lg tracking-tight group shrink-0"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 flex items-center justify-center text-white shadow-md shadow-rose-500/20 group-hover:scale-105 transition-transform duration-300">
            <Camera className="w-4 h-4" />
          </div>
          <span className="font-extrabold tracking-tight">
            Photo
            <span className="bg-gradient-to-r from-rose-500 to-amber-500 bg-clip-text text-transparent">
              Match
            </span>
          </span>
        </Link>

        {/* Jobb oldal: Csak a profil elérése */}
        <div className="relative" ref={menuRef}>
          {user ? (
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="flex items-center gap-2.5 pl-1.5 pr-2.5 py-1 rounded-lg hover:bg-neutral-100 dark:hover:bg-white/[0.06] border border-transparent hover:border-neutral-200 dark:hover:border-white/[0.08] transition-all"
              aria-expanded={menuOpen}
              aria-label="Profil menü"
            >
              {user.avatarUrl ? (
                <img
                  src={user.avatarUrl}
                  alt={user.name}
                  className="w-8 h-8 rounded-lg object-cover border border-neutral-200 dark:border-white/15"
                />
              ) : (
                <div className="w-8 h-8 rounded-lg bg-neutral-200 dark:bg-neutral-800 flex items-center justify-center text-neutral-700 dark:text-neutral-300">
                  {role === 'COMPANY' ? (
                    <Building2 className="w-4 h-4" />
                  ) : (
                    <UserIcon className="w-4 h-4" />
                  )}
                </div>
              )}

              <div className="hidden sm:block text-left">
                <div className="text-xs font-semibold text-neutral-900 dark:text-white leading-tight">
                  {user.name}
                </div>
                <div className="text-[10px] text-neutral-500 dark:text-neutral-400">
                  {getRoleLabel()}
                </div>
              </div>

              <ChevronDown
                className={`w-3.5 h-3.5 text-neutral-400 transition-transform duration-200 ${
                  menuOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 text-xs font-semibold transition-all shadow-xs"
            >
              <UserIcon className="w-3.5 h-3.5" />
              <span>Belépés / Profil</span>
              <ChevronDown
                className={`w-3.5 h-3.5 opacity-70 transition-transform duration-200 ${
                  menuOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
          )}

          {/* Profil elérési és beállítási menü */}
          {menuOpen && (
            <div className="absolute right-0 mt-2 w-64 rounded-xl bg-white dark:bg-[#14151c] border border-neutral-200 dark:border-white/[0.1] shadow-xl py-2 z-50">
              {user ? (
                <>
                  <div className="px-3.5 py-2 border-b border-neutral-100 dark:border-white/[0.06]">
                    <div className="text-xs font-bold text-neutral-900 dark:text-white truncate">
                      {user.name}
                    </div>
                    <div className="text-[11px] text-neutral-500 dark:text-neutral-400 truncate">
                      {user.email}
                    </div>
                  </div>

                  <div className="p-1.5 space-y-0.5">
                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        navigate('/photographer/dashboard');
                      }}
                      className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs font-medium text-neutral-800 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-white/[0.06] transition-colors text-left"
                    >
                      <Briefcase className="w-4 h-4 text-rose-500" />
                      Portfólió és Profil megnyitása
                    </button>
                  </div>
                </>
              ) : (
                <div className="px-3.5 py-2 border-b border-neutral-100 dark:border-white/[0.06]">
                  <div className="text-xs font-bold text-neutral-900 dark:text-white">
                    Nincs bejelentkezett profil
                  </div>
                  <div className="text-[11px] text-neutral-500 dark:text-neutral-400">
                    Válassz profilt a belépéshez
                  </div>
                </div>
              )}

              {/* Felhasználói nézet / belépés választó (Fotós, Magánszemély, Cég) */}
              <div className="px-3 py-2 border-t border-neutral-100 dark:border-white/[0.06]">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-neutral-400 mb-1.5 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-rose-500" />
                  {user ? 'Fióktípus váltása' : 'Belépés fiókkal'}
                </div>
                <div className="grid grid-cols-1 gap-1">
                  <button
                    type="button"
                    onClick={() => {
                      login('PHOTOGRAPHER');
                      setMenuOpen(false);
                    }}
                    className={`w-full text-left px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors ${
                      role === 'PHOTOGRAPHER'
                        ? 'bg-neutral-900 text-white dark:bg-white dark:text-black font-semibold'
                        : 'text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-white/[0.06]'
                    }`}
                  >
                    Fotós (Portfólió tulajdonos)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      login('CLIENT');
                      setMenuOpen(false);
                    }}
                    className={`w-full text-left px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors ${
                      role === 'CLIENT'
                        ? 'bg-neutral-900 text-white dark:bg-white dark:text-black font-semibold'
                        : 'text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-white/[0.06]'
                    }`}
                  >
                    Magánszemély
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      login('COMPANY');
                      setMenuOpen(false);
                    }}
                    className={`w-full text-left px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors ${
                      role === 'COMPANY'
                        ? 'bg-neutral-900 text-white dark:bg-white dark:text-black font-semibold'
                        : 'text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-white/[0.06]'
                    }`}
                  >
                    Céges megrendelő
                  </button>
                </div>
              </div>

              {/* Megjelenés (Sötét / Világos mód) */}
              <div className="p-1.5 border-t border-neutral-100 dark:border-white/[0.06]">
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs font-medium text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-white/[0.06] transition-colors"
                >
                  <span className="flex items-center gap-2">
                    {theme === 'dark' ? (
                      <Sun className="w-4 h-4 text-amber-400" />
                    ) : (
                      <Moon className="w-4 h-4 text-neutral-600" />
                    )}
                    {theme === 'dark' ? 'Világos módra váltás' : 'Sötét módra váltás'}
                  </span>
                </button>

                {user && (
                  <button
                    type="button"
                    onClick={() => {
                      logout();
                      setMenuOpen(false);
                    }}
                    className="w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-xs font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors mt-0.5"
                  >
                    <LogOut className="w-4 h-4" />
                    Kijelentkezés
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
