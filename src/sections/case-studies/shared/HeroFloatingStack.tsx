import { ReactNode } from 'react';

interface HeroFloatingStackProps {
  side: 'left' | 'right';
  topClassName?: string;
  children: ReactNode;
}


const HeroFloatingStack = ({ side, topClassName = 'top-10 md:top-14', children }: HeroFloatingStackProps) => {
  const sideClass = side === 'left' ? 'right-full mr-6' : 'left-full ml-6';

  return <div className={`pointer-events-none absolute ${sideClass} ${topClassName} z-10 hidden flex-col items-start gap-4 sm:flex`}>{children}</div>;
};

export default HeroFloatingStack;
