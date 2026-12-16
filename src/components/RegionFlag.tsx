import type { Currency } from '../data/catalog';

interface RegionFlagProps {
  code: Currency;
  className?: string;
}

/**
 * Crisp cross-platform vector flags (renders cleanly on macOS, Windows, iOS & Android
 * without relying on OS flag emoji fonts).
 */
export function RegionFlag({ code, className = 'w-[18px] h-[13px]' }: RegionFlagProps) {
  const baseClass = `inline-block shrink-0 rounded-[2px] ring-1 ring-black/20 dark:ring-white/20 ${className}`;

  switch (code) {
    case 'USD':
      return (
        <svg viewBox="0 0 24 16" className={baseClass} aria-hidden="true">
          <rect width="24" height="16" fill="#FFFFFF" />
          <rect y="0" width="24" height="1.23" fill="#B22234" />
          <rect y="2.46" width="24" height="1.23" fill="#B22234" />
          <rect y="4.92" width="24" height="1.23" fill="#B22234" />
          <rect y="7.38" width="24" height="1.23" fill="#B22234" />
          <rect y="9.85" width="24" height="1.23" fill="#B22234" />
          <rect y="12.31" width="24" height="1.23" fill="#B22234" />
          <rect y="14.77" width="24" height="1.23" fill="#B22234" />
          <rect width="10.4" height="8.62" fill="#3C3B6E" />
          <g fill="#FFFFFF">
            <circle cx="2" cy="1.8" r="0.55" />
            <circle cx="4.2" cy="1.8" r="0.55" />
            <circle cx="6.4" cy="1.8" r="0.55" />
            <circle cx="8.6" cy="1.8" r="0.55" />
            <circle cx="3.1" cy="3.6" r="0.55" />
            <circle cx="5.3" cy="3.6" r="0.55" />
            <circle cx="7.5" cy="3.6" r="0.55" />
            <circle cx="2" cy="5.4" r="0.55" />
            <circle cx="4.2" cy="5.4" r="0.55" />
            <circle cx="6.4" cy="5.4" r="0.55" />
            <circle cx="8.6" cy="5.4" r="0.55" />
            <circle cx="3.1" cy="7.1" r="0.55" />
            <circle cx="5.3" cy="7.1" r="0.55" />
            <circle cx="7.5" cy="7.1" r="0.55" />
          </g>
        </svg>
      );

    case 'EUR':
      return (
        <svg viewBox="0 0 24 16" className={baseClass} aria-hidden="true">
          <rect width="24" height="16" fill="#003399" />
          <g fill="#FFCC00">
            <circle cx="12" cy="3" r="0.7" />
            <circle cx="14.5" cy="3.7" r="0.7" />
            <circle cx="16.3" cy="5.5" r="0.7" />
            <circle cx="17" cy="8" r="0.7" />
            <circle cx="16.3" cy="10.5" r="0.7" />
            <circle cx="14.5" cy="12.3" r="0.7" />
            <circle cx="12" cy="13" r="0.7" />
            <circle cx="9.5" cy="12.3" r="0.7" />
            <circle cx="7.7" cy="10.5" r="0.7" />
            <circle cx="7" cy="8" r="0.7" />
            <circle cx="7.7" cy="5.5" r="0.7" />
            <circle cx="9.5" cy="3.7" r="0.7" />
          </g>
        </svg>
      );

    case 'GBP':
      return (
        <svg viewBox="0 0 24 16" className={baseClass} aria-hidden="true">
          <rect width="24" height="16" fill="#012169" />
          <path d="M0 0L24 16M24 0L0 16" stroke="#FFFFFF" strokeWidth="3.2" />
          <path d="M0 0L24 16M24 0L0 16" stroke="#C8102E" strokeWidth="1.4" />
          <path d="M12 0V16M0 8H24" stroke="#FFFFFF" strokeWidth="4.6" />
          <path d="M12 0V16M0 8H24" stroke="#C8102E" strokeWidth="2.6" />
        </svg>
      );

    case 'JPY':
      return (
        <svg viewBox="0 0 24 16" className={baseClass} aria-hidden="true">
          <rect width="24" height="16" fill="#FFFFFF" />
          <circle cx="12" cy="8" r="4.6" fill="#BC002D" />
        </svg>
      );

    case 'AUD':
      return (
        <svg viewBox="0 0 24 16" className={baseClass} aria-hidden="true">
          <rect width="24" height="16" fill="#00008B" />
          <g>
            <path d="M0 0L12 8M12 0L0 8" stroke="#FFFFFF" strokeWidth="1.8" />
            <path d="M0 0L12 8M12 0L0 8" stroke="#FF0000" strokeWidth="0.8" />
            <path d="M6 0V8M0 4H12" stroke="#FFFFFF" strokeWidth="2.4" />
            <path d="M6 0V8M0 4H12" stroke="#FF0000" strokeWidth="1.3" />
          </g>
          <g fill="#FFFFFF">
            <circle cx="6" cy="12" r="1.45" />
            <circle cx="18" cy="4" r="0.85" />
            <circle cx="15.5" cy="7.5" r="0.85" />
            <circle cx="20.5" cy="7" r="0.85" />
            <circle cx="18" cy="12.2" r="0.95" />
            <circle cx="19.3" cy="9.5" r="0.55" />
          </g>
        </svg>
      );

    case 'CNY':
      return (
        <svg viewBox="0 0 24 16" className={baseClass} aria-hidden="true">
          <rect width="24" height="16" fill="#DE2910" />
          <polygon
            points="4.8,2.2 5.45,4.15 7.5,4.15 5.85,5.35 6.45,7.3 4.8,6.1 3.15,7.3 3.75,5.35 2.1,4.15 4.15,4.15"
            fill="#FFDE00"
          />
          <g fill="#FFDE00">
            <circle cx="9.2" cy="2.3" r="0.65" />
            <circle cx="10.7" cy="3.9" r="0.65" />
            <circle cx="10.7" cy="6.1" r="0.65" />
            <circle cx="9.2" cy="7.7" r="0.65" />
          </g>
        </svg>
      );
  }
}
