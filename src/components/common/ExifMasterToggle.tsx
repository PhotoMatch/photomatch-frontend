import React from 'react';

interface ExifMasterToggleProps {
  allVisible: boolean;
  onToggle: () => void;
  className?: string;
}

/**
 * Egyszerre kapcsolja az összes EXIF-mező láthatóságát.
 */
export const ExifMasterToggle: React.FC<ExifMasterToggleProps> = ({
  allVisible,
  onToggle,
  className = '',
}) => (
  <button
    type="button"
    role="switch"
    aria-checked={allVisible}
    onClick={onToggle}
    title={allVisible ? 'Összes EXIF adat elrejtése' : 'Összes EXIF adat megjelenítése'}
    className={`group inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.12em] transition-colors ${
      allVisible ? 'text-ink' : 'text-muted hover:text-ink'
    } ${className}`}
  >
    <span
      className={`relative h-[18px] w-8 rounded-full border transition-colors ${
        allVisible ? 'border-ink bg-ink' : 'border-line-strong bg-transparent'
      }`}
    >
      <span
        className={`absolute top-[2px] h-3 w-3 rounded-full transition-all duration-200 ${
          allVisible ? 'left-[16px] bg-paper' : 'left-[2px] bg-muted group-hover:bg-ink'
        }`}
      />
    </span>
    Összes EXIF
  </button>
);
