import { Icon } from '@iconify/react';

interface StoreBadgesProps {
  productName: string;
  appStoreUrl: string;
  googlePlayUrl: string;
  className?: string;
}

const StoreBadges = ({ productName, appStoreUrl, googlePlayUrl, className = '' }: StoreBadgesProps) => (
  <div className={className}>
    <a
      href={appStoreUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Download ${productName} on the Apple App Store (opens in a new tab)`}
      className="flex transform items-center gap-3 rounded-xl bg-black px-5 py-3 text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      <Icon icon="mdi:apple" className="h-7 w-7 shrink-0" aria-hidden="true" />
      <span className="text-left leading-tight">
        <span className="block text-[11px]">Download on the</span>
        <span className="-mt-0.5 block text-lg font-semibold">App Store</span>
      </span>
    </a>

    <a
      href={googlePlayUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Get ${productName} on Google Play (opens in a new tab)`}
      className="flex transform items-center gap-3 rounded-xl bg-black px-5 py-3 text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      <Icon icon="mdi:google-play" className="h-6 w-6 shrink-0" aria-hidden="true" />
      <span className="text-left leading-tight">
        <span className="block text-[11px]">GET IT ON</span>
        <span className="-mt-0.5 block text-lg font-semibold">Google Play</span>
      </span>
    </a>
  </div>
);

export default StoreBadges;
