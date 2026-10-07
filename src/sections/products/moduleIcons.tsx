import type { ModuleIconKey } from '../../data/productsData';

const stroke = {
  className: 'h-full w-full',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

export const moduleIcons: Record<ModuleIconKey, JSX.Element> = {
  project: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...stroke}>
      <rect x="3" y="4" width="5" height="16" rx="1" />
      <rect x="9.5" y="4" width="5" height="10" rx="1" />
      <rect x="16" y="4" width="5" height="13" rx="1" />
    </svg>
  ),
  processes: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...stroke}>
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path d="M9 3h6a1 1 0 0 1 1 1v1H8V4a1 1 0 0 1 1-1z" />
      <path d="M8 11l2 2 4-4" />
      <path d="M8 16h6" />
    </svg>
  ),
  meetings: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...stroke}>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 9h18" />
      <path d="M8 3v4" />
      <path d="M16 3v4" />
    </svg>
  ),
  leads: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...stroke}>
      <path d="M4 5h16l-6 8v5l-4 2v-7z" />
    </svg>
  ),
  hr: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...stroke}>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M3.5 20a5.5 5.5 0 0 1 11 0" />
      <path d="M16 11l1.5 1.5L21 9" />
    </svg>
  ),
  finance: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...stroke}>
      <rect x="3" y="6" width="18" height="13" rx="2" />
      <path d="M3 10h18" />
      <circle cx="16.5" cy="14" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  ),
  realEstate: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...stroke}>
      <path d="M4 11l8-7 8 7" />
      <path d="M6 10v10h12V10" />
      <path d="M10 20v-6h4v6" />
    </svg>
  ),
  dairy: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-full w-full" fill="currentColor" stroke="none">
      <circle cx="7" cy="8" r="2" />
      <circle cx="12" cy="6" r="2" />
      <circle cx="17" cy="8" r="2" />
      <path d="M12 11c-3.5 0-6 2.3-6 5a3 3 0 0 0 3 3c1.2 0 1.8-.6 3-.6s1.8.6 3 .6a3 3 0 0 0 3-3c0-2.7-2.5-5-6-5z" />
    </svg>
  ),
  workforce: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...stroke}>
      <circle cx="8" cy="8" r="3" />
      <circle cx="16" cy="8" r="3" />
      <path d="M2 20c0-3 2.5-5 6-5s6 2 6 5" />
      <path d="M14 15c3 0 6 2 6 5" />
    </svg>
  ),
  gym: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...stroke}>
      <path d="M6.5 8.5v7" />
      <path d="M17.5 8.5v7" />
      <rect x="4" y="10" width="2.5" height="4" rx="0.5" />
      <rect x="17.5" y="10" width="2.5" height="4" rx="0.5" />
      <path d="M9 12h6" />
    </svg>
  ),
  goals: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...stroke}>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
    </svg>
  ),
  assets: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...stroke}>
      <rect x="3" y="4" width="18" height="4" rx="1" />
      <path d="M4 8v11a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V8" />
      <path d="M10 12h4" />
    </svg>
  ),
  furniture: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...stroke}>
      <path d="M5 12V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4" />
      <path d="M3 12h18v4a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z" />
      <path d="M4 17v2" />
      <path d="M20 17v2" />
    </svg>
  ),
  jobs: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...stroke}>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <path d="M3 12h18" />
    </svg>
  ),
  relationship: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...stroke}>
      <path d="M12 20s-7-4.4-9-8.5C1.5 8 3 5 6 5c2 0 3 1.2 3.7 2.2C10.5 6.2 11.5 5 13.5 5c3 0 4.5 3 3 6.5C14.5 15.6 12 20 12 20z" />
    </svg>
  ),
  restaurant: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...stroke}>
      <path d="M7 3v7a2 2 0 0 0 2 2v9" />
      <path d="M7 3v4" />
      <path d="M10 3v4" />
      <path d="M17 3c-1.5 0-2.5 1.5-2.5 4s1 4 2.5 4v10" />
    </svg>
  ),
  smartLinks: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...stroke}>
      <path d="M9 15l6-6" />
      <path d="M11 6l1-1a3.5 3.5 0 0 1 5 5l-1 1" />
      <path d="M13 18l-1 1a3.5 3.5 0 0 1-5-5l1-1" />
    </svg>
  ),
  society: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...stroke}>
      <rect x="3" y="9" width="7" height="12" rx="1" />
      <rect x="14" y="4" width="7" height="17" rx="1" />
      <path d="M6 13h1" />
      <path d="M6 17h1" />
      <path d="M17 8h1" />
      <path d="M17 12h1" />
      <path d="M17 16h1" />
    </svg>
  ),
  vendors: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...stroke}>
      <rect x="2" y="8" width="12" height="8" rx="1" />
      <path d="M14 11h4l3 3v2h-7" />
      <circle cx="7" cy="18" r="1.6" />
      <circle cx="17.5" cy="18" r="1.6" />
    </svg>
  ),
};

const defaultIcon = (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...stroke}>
    <path d="M9 16.2L4.8 12l-1.4 1.4L9 19L21 7l-1.4-1.4z" />
  </svg>
);

export const getModuleIcon = (key?: ModuleIconKey) => (key ? moduleIcons[key] : defaultIcon);
