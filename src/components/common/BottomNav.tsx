import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Compass, Map, PlusSquare, MessageSquare, User } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

type NavItem = {
  label: string;
  to: string;
  active: boolean;
  badge?: boolean;
  photographerOnly?: boolean;
  icon: (active: boolean) => React.ReactNode;
};

export const BottomNav: React.FC = () => {
  const location = useLocation();
  const { user, role } = useAuth();

  const isActive = (paths: string[]) => paths.includes(location.pathname);
  const iconClass = (active: boolean) =>
    `h-5 w-5 transition-all duration-200 ${active ? 'stroke-[2]' : 'stroke-[1.5]'}`;

  const navItems: NavItem[] = [
    {
      label: 'Felfedezés',
      to: '/',
      active: isActive(['/']),
      icon: (active) => <Compass className={iconClass(active)} />,
    },
    {
      label: 'Térkép',
      to: '/map',
      active: isActive(['/map']),
      icon: (active) => <Map className={iconClass(active)} />,
    },
    {
      label: 'Feltöltés',
      to: '/photographer/upload',
      active: isActive(['/photographer/upload']),
      photographerOnly: true,
      icon: (active) => <PlusSquare className={iconClass(active)} />,
    },
    {
      label: role === 'PHOTOGRAPHER' ? 'Ajánlatok' : 'Ajánlataim',
      to: role === 'PHOTOGRAPHER' ? '/photographer/inquiries' : '/inquiries',
      active: isActive(['/photographer/inquiries', '/inquiries']),
      badge: true,
      icon: (active) => <MessageSquare className={iconClass(active)} />,
    },
    {
      label: 'Portfólió',
      to: '/photographer/dashboard',
      active: isActive(['/photographer/dashboard', '/profile']),
      icon: (active) =>
        user?.avatarUrl ? (
          <img
            src={user.avatarUrl}
            alt=""
            className={`h-[22px] w-[22px] rounded-full object-cover transition-all ${
              active
                ? 'ring-1 ring-ink ring-offset-2 ring-offset-paper'
                : 'opacity-70 grayscale'
            }`}
          />
        ) : (
          <User className={iconClass(active)} />
        ),
    },
  ];

  const visibleNavItems = navItems.filter(
    (item) => !item.photographerOnly || role === 'PHOTOGRAPHER'
  );

  return (
    <nav
      aria-label="Fő navigáció"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/95 backdrop-blur-md"
    >
      <div className="mx-auto flex h-14 max-w-md items-center px-2">
        {visibleNavItems.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            aria-current={item.active ? 'page' : undefined}
            className={`relative flex flex-1 flex-col items-center justify-center gap-1 py-1.5 text-[10px] transition-colors ${
              item.active ? 'text-ink' : 'text-muted hover:text-ink'
            }`}
          >
            <span className="relative flex items-center justify-center">
              {item.icon(item.active)}
              {item.badge && !item.active && (
                <span className="absolute -right-1 -top-0.5 h-1.5 w-1.5 rounded-full bg-ink" />
              )}
            </span>
            <span className={item.active ? 'font-medium' : ''}>{item.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
};
