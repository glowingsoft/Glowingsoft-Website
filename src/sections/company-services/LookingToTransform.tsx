import DynamicHeading from '../../components/common/DynamicHeading';
import { Button } from '../../components/ui/Button';
import { useNavigation } from '../../hooks/useNavigation';
import './style.css';

const tick = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    className="text-primary"
  >
    <path fill="currentColor" d="M9 16.2L4.8 12l-1.4 1.4L9 19L21 7l-1.4-1.4z" />
  </svg>
);

interface LookingToTransformProps {
  initialHeading?: string;
  highlightHeading: string;
  remainingText: string;
  desc: string;
  points: string[];
}

const LookingToTransform = ({
  initialHeading = 'Looking to',
  highlightHeading,
  remainingText,
  desc,
  points,
}: LookingToTransformProps) => {
  const { scrollToContactForm } = useNavigation();

  return (
    <section className="lookingTransformBg my-16 w-full text-gray-600">
      <div className="mx-auto max-w-7xl px-4 pb-14 pt-16 text-center">
        <h2 className="mb-6 font-righteous text-3xl text-gray-900 md:text-4xl">
          {initialHeading}{' '}
          <DynamicHeading
            text={highlightHeading}
            className="text-3xl text-primary md:text-4xl"
            strokeColor="#D50000"
            underlineOffset="0px"
          />{' '}
          {remainingText}
        </h2>

        <p className="text-md mx-auto font-light tracking-wide text-gray-600 sm:text-lg">
          {desc}
        </p>

        <div className="mx-auto mt-6 flex flex-wrap items-center justify-center gap-y-3">
          {points?.map((point, index) => (
            <p
              key={index}
              className="text-md mx-auto flex items-center justify-start gap-2 text-gray-600 sm:text-lg"
            >
              {tick} {point}
            </p>
          ))}
        </div>

        <div className="mt-8">
          <Button
            variant="primary"
            onClick={scrollToContactForm}
            className="flex items-center justify-center px-7 py-3 text-[1.11rem] font-normal"
          >
            Schedule a Call
          </Button>
        </div>
      </div>
    </section>
  );
};

export default LookingToTransform;
