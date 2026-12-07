import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Aperture,
  Check,
  ChevronDown,
  LogOut,
  User as UserIcon,
  Sun,
  Moon,
  ArrowUpRight,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import type { UserRole } from '../../types';

const ROLE_LABELS: Record<UserRole, string> = {
  PHOTOGRAPHER: 'Fotós',
  COMPANY: 'Cég',
  CLIENT: 'Magánszemély',
};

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
    if (role === 'PHOTOGRAPHER') return 'Fotós';
    if (role === 'COMPANY') return 'Céges fiók';
    if (role === 'CLIENT') return 'Magánszemély';
    return 'Vendég';
  };

  const chooseRole = (nextRole: UserRole) => {
    login(nextRole);
    setMenuOpen(false);
    navigate(nextRole === 'PHOTOGRAPHER' ? '/photographer/dashboard' : '/');
  };

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/90 backdrop-blur-md transition-colors">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5" aria-label="PhotoMatch – kezdőlap">
          <span className="flex h-7 w-7 items-center justify-center rounded-[3px] bg-ink text-paper">
            <Aperture className="h-4 w-4" strokeWidth={1.75} />
          </span>
          <span className="font-display text-[19px] leading-none text-ink">PhotoMatch</span>
        </Link>

        <div className="relative" ref={menuRef}>
          {user ? (
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="flex items-center gap-1.5 rounded-full p-0.5 text-ink transition-opacity hover:opacity-70"
              aria-expanded={menuOpen}
              aria-label={`Profil menü – ${user.name}`}
              title={user.name}
            >
              {user.avatarUrl ? (
                <img
                  src={user.avatarUrl}
                  alt={user.name}
                  className="h-7 w-7 rounded-full border border-line object-cover"
                />
              ) : (
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-line bg-surface text-[11px] font-medium">
                  {user.name.charAt(0)}
                </span>
              )}
              <ChevronDown
                className={`h-3.5 w-3.5 text-muted transition-transform duration-200 ${
                  menuOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-line-strong"
            >
              <UserIcon className="h-3.5 w-3.5" strokeWidth={1.75} />
              Belépés
              <ChevronDown
                className={`h-3 w-3 text-muted transition-transform duration-200 ${
                  menuOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
          )}

          {menuOpen && (
            <div className="absolute right-0 mt-2 w-64 overflow-hidden rounded-md border border-line bg-surface shadow-xl shadow-black/5">
              {user ? (
                <>
                  <div className="border-b border-line px-4 py-3">
                    <p className="truncate text-xs font-medium text-ink">{user.name}</p>
                    <p className="mt-0.5 truncate text-[11px] text-muted">{user.email}</p>
                  </div>

                  <div className="p-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        navigate('/profile');
                      }}
                      className="flex w-full items-center justify-between rounded px-2.5 py-2 text-xs text-ink transition-colors hover:bg-paper"
                    >
                      Profil megnyitása
                      <ArrowUpRight className="h-3.5 w-3.5 text-muted" strokeWidth={1.75} />
                    </button>
                  </div>
                </>
              ) : (
                <div className="border-b border-line px-4 py-3">
                  <p className="text-xs font-medium text-ink">Nincs bejelentkezve</p>
                  <p className="mt-0.5 text-[11px] text-muted">Válassz fiókot a folytatáshoz.</p>
                </div>
              )}

              <div className="border-t border-line px-3 py-2.5">
                <p className="mb-1 px-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-muted">
                  {user ? 'Fiókváltás' : 'Belépés mint'}
                </p>
                {(Object.keys(ROLE_LABELS) as UserRole[]).map((itemRole) => {
                  const selected = role === itemRole;
                  return (
                    <button
                      key={itemRole}
                      type="button"
                      onClick={() => chooseRole(itemRole)}
                      className="flex w-full items-center justify-between rounded px-0.5 py-1.5 text-xs text-ink transition-colors hover:text-muted"
                    >
                      <span className={selected ? 'font-medium' : ''}>{ROLE_LABELS[itemRole]}</span>
                      {selected && <Check className="h-3.5 w-3.5" strokeWidth={1.75} />}
                    </button>
                  );
                })}
              </div>

              <div className="border-t border-line p-1.5">
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="flex w-full items-center justify-between rounded px-2.5 py-2 text-xs text-ink transition-colors hover:bg-paper"
                >
                  <span className="flex items-center gap-2">
                    {theme === 'dark' ? (
                      <Sun className="h-3.5 w-3.5 text-muted" strokeWidth={1.75} />
                    ) : (
                      <Moon className="h-3.5 w-3.5 text-muted" strokeWidth={1.75} />
                    )}
                    Megjelenés
                  </span>
                  <span className="text-[10px] text-muted">{theme === 'dark' ? 'Világos' : 'Sötét'}</span>
                </button>

                {user && (
                  <button
                    type="button"
                    onClick={() => {
                      logout();
                      setMenuOpen(false);
                      navigate('/');
                    }}
                    className="flex w-full items-center gap-2 rounded px-2.5 py-2 text-xs text-ink transition-colors hover:bg-paper"
                  >
                    <LogOut className="h-3.5 w-3.5 text-muted" strokeWidth={1.75} />
                    Kijelentkezés
                  </button>
                )}
              </div>

              {user && (
                <div className="border-t border-line px-4 py-2.5">
                  <p className="text-[10px] text-muted">Bejelentkezve: {getRoleLabel()}</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
