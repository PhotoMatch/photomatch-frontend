import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Compass, PlusSquare, MessageSquare, User } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const BottomNav: React.FC = () => {
  const location = useLocation();
  const { user } = useAuth();

  const isActive = (paths: string[]) => paths.includes(location.pathname);

  const navItems = [
    {
      label: 'Felfedezés',
      to: '/',
      active: isActive(['/']),
      icon: (active: boolean) => (
        <Compass className={`w-5 h-5 transition-transform duration-200 ${active ? 'scale-110 stroke-[2.25]' : 'stroke-[1.75]'}`} />
      ),
    },
    {
      label: 'Feltöltés',
      to: '/photographer/upload',
      active: isActive(['/photographer/upload']),
      icon: (active: boolean) => (
        <PlusSquare className={`w-5 h-5 transition-transform duration-200 ${active ? 'scale-110 stroke-[2.25]' : 'stroke-[1.75]'}`} />
      ),
    },
    {
      label: 'Ajánlatok',
      to: '/photographer/inquiries',
      active: isActive(['/photographer/inquiries']),
      badge: true,
      icon: (active: boolean) => (
        <MessageSquare className={`w-5 h-5 transition-transform duration-200 ${active ? 'scale-110 stroke-[2.25]' : 'stroke-[1.75]'}`} />
      ),
    },
    {
      label: 'Portfólió',
      to: '/photographer/dashboard',
      active: isActive(['/photographer/dashboard', '/profile']),
      icon: (active: boolean) =>
        user?.avatarUrl ? (
          <img
            src={user.avatarUrl}
            alt={user.name}
            className={`w-6 h-6 rounded-full object-cover transition-all ${
              active
                ? 'ring-2 ring-neutral-900 dark:ring-white ring-offset-1 ring-offset-white dark:ring-offset-[#0c0d12]'
                : 'opacity-80 hover:opacity-100'
            }`}
          />
        ) : (
          <User className={`w-5 h-5 transition-transform duration-200 ${active ? 'scale-110 stroke-[2.25]' : 'stroke-[1.75]'}`} />
        ),
    },
  ];

  return (
    <nav
      aria-label="Fő navigáció"
      className="fixed bottom-0 left-0 right-0 z-40 bg-white/90 dark:bg-[#0c0d12]/90 backdrop-blur-xl border-t border-neutral-200 dark:border-white/[0.08] transition-colors duration-200"
    >
      <div className="max-w-lg mx-auto h-16 px-2 flex items-center justify-around">
        {navItems.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className={`relative flex flex-col items-center justify-center gap-1 px-4 py-1.5 rounded-lg transition-colors duration-150 ${
              item.active
                ? 'text-neutral-900 dark:text-white'
                : 'text-neutral-500 hover:text-neutral-800 dark:text-neutral-400 dark:hover:text-neutral-200'
            }`}
          >
            {/* Aktív felső jelzőcsík Instagram-stílusban */}
            {item.active && (
              <span className="absolute -top-1.5 w-6 h-0.5 rounded-sm bg-neutral-900 dark:bg-white" />
            )}

            <div className="relative flex items-center justify-center">
              {item.icon(item.active)}
              {item.badge && (
                <span className="absolute -top-0.5 -right-1 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white dark:ring-[#0c0d12]" />
              )}
            </div>
            <span className={`text-[10px] tracking-tight ${item.active ? 'font-bold' : 'font-medium'}`}>
              {item.label}
            </span>
          </Link>
        ))}
      </div>
    </nav>
  );
};
