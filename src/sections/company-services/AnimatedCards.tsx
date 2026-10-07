import { useEffect, useRef } from 'react';
// import './style.css';
import '../home/style.css'

interface AnimatedCardsProps {
  initialHeading: string;
  highlightHeading: string;
  secondPartHeading: string;
  dynamicHeading: string;
  remainingText: string;
  description: string;
  data: any[];
}

export default function AnimatedCards({
  initialHeading,
  highlightHeading,
  secondPartHeading,
  dynamicHeading,
  remainingText,
  description,
  data,
}: AnimatedCardsProps) {
  const curveRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    const curve = curveRef.current;
    if (!curve) return;

    const path = curve.querySelector<SVGPathElement>('path');
    if (!path) return;

    const pathLength = path.getTotalLength();

    path.style.strokeDasharray = pathLength.toString();
    path.style.strokeDashoffset = pathLength.toString();

    const handleAnimate = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          path.style.transition = 'stroke-dashoffset 1s ease';
          path.style.strokeDashoffset = '0';
          observer.disconnect();
        }
      });
    };

    const observer = new IntersectionObserver(handleAnimate, {
      threshold: 0.5,
    });

    observer.observe(curve);

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section className="px-4 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center sm:mb-16">
            <h2 className="mb-6 font-righteous text-2xl text-gray-900 sm:text-3xl md:text-3xl">
              {initialHeading}{' '}
              <span className="text-red-600">{highlightHeading}</span>{' '}
              {secondPartHeading}{' '}
              <span className="text-red-600">{dynamicHeading}</span>{' '}
              {remainingText}
            </h2>

            <p className="text-md mx-auto max-w-6xl leading-relaxed text-gray-600 sm:text-lg">
              {description}
            </p>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 xl:gap-10">
            {data?.map((item, index) => (
              <div
                key={item.id}
                className={`${item.className} empowering-card group relative flex min-h-[23rem] flex-col rounded-2xl p-6 ${
                  index === 1 ? 'lg:-mt-8' : ''
                }`}
              >
                <div className="">
                  <h3 className="mb-2 text-2xl font-medium tracking-normal text-gray-800 duration-300 group-hover:text-gray-100">
                    {item.title}
                  </h3>
                  <p className="text-md mb-6 leading-7 text-gray-700 duration-300 group-hover:text-gray-100">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
