import heroLayer from '../../assets/images/heroSection/heroLayer.png';
import { Button } from '../../components/ui/Button';
import { useNavigation } from '../../hooks/useNavigation';
import './style.css';

interface HeroSectionProps {
  initialHeading?: string;
  highlightHeading?: string;
  secondPartHeading?: string;
  description?: string;
  imageUrl?: string;
  imageClassName?: string;
  learnMore?: boolean;
  ctaLabel?: string;
  onCtaClick?: () => void;
}

const ImageHeroSection = ({
  initialHeading,
  highlightHeading,
  secondPartHeading,
  description,
  // imageClassName,
  imageUrl,
  learnMore = true,
  ctaLabel = 'Hire Us',
  onCtaClick,
}: HeroSectionProps) => {
  const { navigateToContact } = useNavigation();

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    const target = document.getElementById('learn-more');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if ((target as HTMLElement).tabIndex === -1) return;
      (target as HTMLElement).focus({ preventScroll: true });
    }
  };

  return (
    <div>
      <section
        // className={`relative flex min-h-svh items-center justify-start overflow-hidden bg-[#0a0a0a] ${imageClassName}`}
        className={`relative flex min-h-svh items-center justify-start overflow-hidden bg-[#0a0a0a]`}
        style={{
          backgroundImage: imageUrl ? `url('${imageUrl}')` : undefined,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40" />

        {/* Content */}
        <div className="relative z-10 w-full">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-4 lg:px-0">
            <div className="max-w-2xl">
              <h1 className="mb-3 font-righteous text-[1.85rem] leading-[1.3] text-white sm:text-5xl lg:text-5xl lg:leading-[1.3]">
                {initialHeading} <span className="border-x border-primary bg-primary/40 px-2">{highlightHeading}</span> {secondPartHeading}
              </h1>

              <p className="text-md mb-8 leading-relaxed text-white/90 sm:text-lg">{description}</p>

              {!learnMore ? (
                <div className="flex flex-col gap-4 sm:flex-row">
                  <Button
                    variant="primary"
                    onClick={onCtaClick ?? navigateToContact}
                    className="flex items-center justify-center px-7 py-3 text-[0.9rem] sm:py-2.5"
                  >
                    {ctaLabel}
                  </Button>
                </div>
              ) : (
                <div className="flex flex-col gap-4 sm:flex-row">
                  <a
                    href="#learn-more"
                    onClick={handleSmoothScroll}
                    className="flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3 text-[0.95rem] text-white transition-colors hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary/70 focus:ring-offset-2 focus:ring-offset-transparent"
                    aria-label="Learn more about our services section"
                  >
                    Learn More{' '}
                    <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" className="text-white" viewBox="0 0 25 25">
                      <path
                        fill="currentColor"
                        d="M21.08 12.519a.75.75 0 0 1-.22.51l-5.996 6.001a.75.75 0 0 1-1.061-1.06l4.72-4.724H4.328a.75.75 0 0 1 0-1.5h14.188L13.803 7.03a.75.75 0 1 1 1.06-1.06l5.95 5.953a.75.75 0 0 1 .266.596"
                      />
                    </svg>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="">
        <img src={heroLayer} alt="Hero Layer" className="absolute -bottom-20 left-0 right-0 hidden h-[10rem] w-full lg:block" />
      </div>
    </div>
  );
};

export default ImageHeroSection;
