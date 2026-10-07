import { ReactNode } from 'react';

interface HeroBadgeProps {
  icon: ReactNode;
  children: ReactNode;
  className?: string;
}

const HeroBadge = ({ icon, children, className = '' }: HeroBadgeProps) => (
  <span className={`inline-flex w-fit items-center gap-2 whitespace-nowrap rounded-full border bg-white px-4 py-2 text-sm font-medium shadow-sm ${className}`}>
    {icon}
    {children}
  </span>
);

export default HeroBadge;
