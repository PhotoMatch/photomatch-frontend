import React from 'react';
import { Link } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface RequirePhotographerProps {
  children: React.ReactNode;
}

export const RequirePhotographer: React.FC<RequirePhotographerProps> = ({ children }) => {
  const { role } = useAuth();

  if (role === 'PHOTOGRAPHER') {
    return <>{children}</>;
  }

  return (
    <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center px-4 py-16 text-center sm:px-6">
      <span className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-muted">
        <Lock className="h-4 w-4" strokeWidth={1.75} />
      </span>
      <p className="mt-5 text-[10px] font-medium uppercase tracking-[0.14em] text-muted">
        Korlátozott oldal
      </p>
      <h1 className="mt-2 font-display text-3xl leading-tight text-ink">
        Feltöltés csak fotósoknak
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-muted">
        Képfeltöltés kizárólag fotós fiókkal érhető el. Magánszemély és céges fiók
        esetén a feltöltés nem használható.
      </p>
      <p className="mt-2 text-xs text-muted">
        {role === 'GUEST'
          ? 'Jelentkezz be fotós fiókkal a folytatáshoz.'
          : 'Válts fotós fiókra a jobb felső profilmenüben.'}
      </p>
      <Link
        to="/"
        className="mt-6 rounded-sm bg-ink px-4 py-2 text-xs font-medium text-paper transition-opacity hover:opacity-85"
      >
        Vissza a felfedezéshez
      </Link>
    </div>
  );
};
