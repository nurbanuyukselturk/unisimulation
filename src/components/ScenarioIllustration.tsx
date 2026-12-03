import { IllustrationKey } from '../types/game';

interface Props {
  type: IllustrationKey;
}

export function ScenarioIllustration({ type }: Props) {
  const baseClass = 'w-14 h-14 text-[#16587B] shrink-0';

  switch (type) {
    case 'alarm':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={baseClass} aria-hidden="true">
          <circle cx="32" cy="34" r="20" fill="#C7DFEC" stroke="currentColor" strokeWidth="2.5" />
          <path d="M16 14L10 20M48 14L54 20" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          <path d="M32 22V34L40 39" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M22 52L18 57M42 52L46 57" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'bus':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={baseClass} aria-hidden="true">
          <rect x="12" y="12" width="40" height="36" rx="8" fill="#C7DFEC" stroke="currentColor" strokeWidth="2.5" />
          <rect x="17" y="18" width="30" height="14" rx="3" fill="#F5EEDD" stroke="currentColor" strokeWidth="2" />
          <circle cx="21" cy="40" r="3" fill="currentColor" />
          <circle cx="43" cy="40" r="3" fill="currentColor" />
          <path d="M18 48V54M46 48V54" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'wallet':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={baseClass} aria-hidden="true">
          <rect x="10" y="18" width="44" height="30" rx="6" fill="#C7DFEC" stroke="currentColor" strokeWidth="2.5" />
          <path d="M10 22L44 13L47 18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="36" y="28" width="18" height="11" rx="3" fill="#F5EEDD" stroke="currentColor" strokeWidth="2.2" />
          <circle cx="42" cy="33.5" r="2" fill="currentColor" />
        </svg>
      );
    case 'exam':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={baseClass} aria-hidden="true">
          <rect x="14" y="10" width="36" height="44" rx="4" fill="#FAF6EC" stroke="currentColor" strokeWidth="2.5" />
          <path d="M22 22H42M22 30H42M22 38H34" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="44" cy="44" r="10" fill="#84B3CE" stroke="currentColor" strokeWidth="2.2" />
          <path d="M40 44L43 47L49 41" stroke="#F5EEDD" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'coffee':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={baseClass} aria-hidden="true">
          <path d="M16 24H42V38C42 45.18 36.18 51 29 51C21.82 51 16 45.18 16 38V24Z" fill="#C7DFEC" stroke="currentColor" strokeWidth="2.5" />
          <path d="M42 28H46C49.3 28 52 30.7 52 34C52 37.3 49.3 40 46 40H42" stroke="currentColor" strokeWidth="2.5" />
          <path d="M24 12C24 15 26 16 26 19M32 10C32 13 34 14 34 17" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'dorm':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={baseClass} aria-hidden="true">
          <path d="M10 30L32 12L54 30" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="16" y="28" width="32" height="24" rx="3" fill="#C7DFEC" stroke="currentColor" strokeWidth="2.5" />
          <rect x="27" y="38" width="10" height="14" fill="#F5EEDD" stroke="currentColor" strokeWidth="2" />
        </svg>
      );
    case 'bureaucracy':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={baseClass} aria-hidden="true">
          <path d="M24 22C24 16 27 12 32 12C37 12 40 16 40 22C40 26 36 29 36 34H28C28 29 24 26 24 22Z" fill="#C7DFEC" stroke="currentColor" strokeWidth="2.5" />
          <rect x="16" y="34" width="32" height="10" rx="3" fill="#84B3CE" stroke="currentColor" strokeWidth="2.5" />
          <path d="M14 50H50" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'laptop':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={baseClass} aria-hidden="true">
          <rect x="14" y="14" width="36" height="26" rx="4" fill="#C7DFEC" stroke="currentColor" strokeWidth="2.5" />
          <path d="M8 46H56L52 52H12L8 46Z" fill="#84B3CE" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M23 26L28 31L40 21" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'canteen':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={baseClass} aria-hidden="true">
          <path d="M12 28H52L46 46H18L12 28Z" fill="#C7DFEC" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M20 28C20 20 44 20 44 28" fill="#FAF6EC" stroke="currentColor" strokeWidth="2.5" />
          <circle cx="32" cy="17" r="3" fill="currentColor" />
        </svg>
      );
    case 'diploma':
    default:
      return (
        <svg viewBox="0 0 64 64" fill="none" className={baseClass} aria-hidden="true">
          <path d="M8 24L32 14L56 24L32 34L8 24Z" fill="#84B3CE" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M18 29V42C18 46 24 49 32 49C40 49 46 46 46 42V29" fill="#C7DFEC" stroke="currentColor" strokeWidth="2.5" />
          <path d="M52 26V42" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
  }
}
