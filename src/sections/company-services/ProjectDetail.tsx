import { useNavigate } from 'react-router-dom';
import DynamicHeading from '../../components/common/DynamicHeading';
import { Button } from '../../components/ui/Button';

export default function ProjectDetail({
  mockup,
  logo,
  heading,
  dynamicHeading,
  button,
  description,
  features,
  url,
  themeColor,
  reverse = false,
  logoClassName = 'size-24 rounded object-cover object-center',
  comingSoon = false,
  ctaLabel = 'Case Study',
  openInNewTab = true,
}: {
  mockup: string;
  logo?: string;
  heading: string;
  dynamicHeading: string;
  button: string[];
  description: string;
  features: string[];
  url: string;
  themeColor: string;
  reverse?: boolean;
  logoClassName?: string;
  comingSoon?: boolean;
  ctaLabel?: string;
  /** Case studies open in a new tab by default; set false for CTAs that should navigate in-app (e.g. "Contact Us"). */
  openInNewTab?: boolean;
}) {
  const navigate = useNavigate();

  const handleNavigate = (id: string) => {
    const target = id.startsWith('/') ? id : `/case-study/${id}`;
    if (openInNewTab) {
      window.open(target, '_blank', 'noopener,noreferrer');
    } else {
      navigate(target);
    }
  };

  return (
    <section className="py-8 md:py-6">
      <div className={`mx-auto flex max-w-7xl flex-col items-center px-5 py-24 md:flex-row xl:px-0 ${reverse ? 'md:flex-row-reverse' : ''}`}>
        <div className="mb-10 w-5/6 md:mb-0 md:w-1/2 lg:w-full lg:max-w-lg">
          <img loading="lazy" className="rounded object-cover object-center" alt="Project mockup" src={mockup} />
        </div>

        <div className="flex flex-col items-center text-center md:w-1/2 md:items-start md:pl-16 md:text-left lg:flex-grow lg:pl-12">
          {logo && <img loading="lazy" className={logoClassName} alt="Project logo" src={logo} />}

          <h2 className="mb-6 font-righteous text-2xl text-gray-900 sm:text-3xl md:text-4xl">
            <span style={{ color: themeColor }}>
              <DynamicHeading text={heading} className="text-2xl sm:text-3xl md:text-4xl" strokeColor={themeColor} underlineOffset="0px" />
            </span>{' '}
            {dynamicHeading}
          </h2>

          <div className="mb-4 flex flex-wrap gap-4">
            {button.map((label, index) => (
              <p key={index} className="text-md font-Plus Jakarta Sans rounded-xl bg-gray-100 px-4 py-2 font-medium text-black sm:text-lg">
                {label}
              </p>
            ))}
          </div>

          <p className="text-md font-Plus Jakarta Sans mb-3 font-extralight tracking-wider text-gray-500 sm:text-lg">{description}</p>

          <ul className="text-md font-Plus Jakarta Sans sm:text-l mb-6 mt-2 list-disc pl-5 text-left font-light tracking-wider text-[#63a80f]">
            {features.map((feature, index) => (
              <li key={index} style={{ color: themeColor }}>
                {feature}
              </li>
            ))}
          </ul>

          {comingSoon ? (
            <span className="text-md font-Plus Jakarta Sans sm:text-l mb-6 mt-2 inline-flex items-center gap-2 rounded-md bg-gray-100 px-5 py-2.5 font-medium text-gray-500">
              Coming Soon
            </span>
          ) : (
            <Button
              onClick={() => handleNavigate(url)}
              className={`text-md font-Plus Jakarta Sans sm:text-l mb-6 mt-2 list-disc pl-5 text-left font-light tracking-wider`}
              style={{ backgroundColor: themeColor }}
            >
              {ctaLabel}
              <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" className="rotate-[320deg] text-white" viewBox="0 0 25 25">
                <path
                  fill="currentColor"
                  d="M21.08 12.519a.75.75 0 0 1-.22.51l-5.996 6.001a.75.75 0 0 1-1.061-1.06l4.72-4.724H4.328a.75.75 0 0 1 0-1.5h14.188L13.803 7.03a.75.75 0 1 1 1.06-1.06l5.95 5.953a.75.75 0 0 1 .266.596"
                />
              </svg>
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
