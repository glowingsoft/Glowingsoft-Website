import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick-theme.css';
import 'slick-carousel/slick/slick.css';
import { testimonials } from '../../data/MockData';
import DynamicHeading from './DynamicHeading';

interface TestimonialSliderProps {
  headingText?: string;
  headingDynamicWord?: string;
  desc?: string;
}

export default function TestimonialSlider({
  headingText = 'What Clients Say About',
  headingDynamicWord = 'Glowingsoft',
  desc = "Our Success Is Measured By Our Partner's Satisfaction. We Strive To Exceed Expectations With Every Project.",
}: TestimonialSliderProps) {
  const [slidesToShow, setSlidesToShow] = useState(2);
  const [isMobile, setIsMobile] = useState(false);
  const sliderRef = useRef<Slider>(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

  const next = () => {
    if (sliderRef.current) {
      sliderRef.current.slickNext();
    }
  };

  const previous = () => {
    if (sliderRef.current) {
      sliderRef.current.slickPrev();
    }
  };

  const settings = {
    infinite: false,
    slidesToShow: slidesToShow,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
    arrows: false,
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setSlidesToShow(1);
        setIsMobile(true);
      } else {
        setSlidesToShow(2);
        setIsMobile(false);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <section className="px-4 py-16">
      {/* Modal for video playback */}
      {modalOpen && selectedVideo && (
        <div
          className="animate-fadeIn fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70 backdrop-blur-sm transition-opacity duration-300"
          tabIndex={-1}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              setModalOpen(false);
              setSelectedVideo(null);
            }
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setModalOpen(false);
              setSelectedVideo(null);
            }
          }}
        >
          <div
            className="animate-modalPop relative flex w-full max-w-2xl flex-col items-center rounded-sm border border-gray-200 bg-white p-0 shadow-2xl sm:rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* <button
              type="button"
              className="absolute right-4 top-2 rounded-full bg-white/80 px-2 py-1 text-3xl font-bold text-gray-500 hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary"
              onClick={() => {
                setModalOpen(false);
                setSelectedVideo(null);
              }}
              aria-label="Close"
              tabIndex={0}
            >
              &times;
            </button> */}
            <div className="flex w-full flex-col items-center p-2">
              {/* <h3 className="mb-4 font-righteous text-xl text-gray-900">
                Client Testimonial Video
              </h3> */}
              <div className="flex aspect-video w-full items-center justify-center overflow-hidden rounded-lg bg-black">
                <video
                  src={selectedVideo}
                  controls
                  autoPlay
                  className="h-full w-full rounded-lg object-contain"
                />
              </div>
            </div>
          </div>
          <style>{`
            @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
            .animate-fadeIn { animation: fadeIn 0.3s; }
            @keyframes modalPop { from { transform: scale(0.95); opacity: 0; } to { transform: scale(1); opacity: 1; } }
            .animate-modalPop { animation: modalPop 0.25s; }
          `}</style>
        </div>
      )}

      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col items-center justify-between gap-y-3 sm:flex-row">
          <div>
            <h2 className="mb-5 font-righteous text-3xl text-gray-900">
              {headingText}{' '}
              <DynamicHeading
                text={headingDynamicWord}
                className="text-primary sm:text-3xl"
                strokeColor="#D50000"
                underlineOffset="0px"
              />
            </h2>
            <p className="text-gray-600">{desc}</p>
          </div>

          {/* SLIDE CONTROLS */}
          <div className="hidden flex-row gap-2 sm:flex">
            <button
              title="Previous Slide"
              type="button"
              onClick={previous}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 bg-white shadow-md transition-colors duration-200 hover:bg-gray-100"
            >
              <ChevronLeft className="h-5 w-5 text-black" />
            </button>
            <button
              title="Next Slide"
              type="button"
              onClick={next}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 bg-white shadow-md transition-colors duration-200 hover:bg-gray-100"
            >
              <ChevronRight className="h-5 w-5 text-black" />
            </button>
          </div>
        </div>

        <Slider ref={sliderRef} {...settings}>
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="flex-shrink-0 px-2 pb-10 pt-2">
              <div className="relative h-full min-h-[20rem] rounded-xl border border-gray-200 bg-white p-4 shadow-xl sm:p-6">
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-start gap-4">
                    <img loading="lazy"
                      src={testimonial.avatar || '/placeholder.svg'}
                      alt={testimonial.name}
                      className="h-12 w-12 rounded-full border-2 border-gray-200 object-cover sm:h-16 sm:w-16"
                    />
                    <div className="flex-1">
                      <h3 className="text-lg font-medium text-gray-900 sm:text-xl">
                        {testimonial.name}
                      </h3>
                      <p className="mb-1 h-[3px] w-14 bg-primary"></p>

                      <p className="sm:text-md mb-2 text-sm text-gray-600">
                        {testimonial.role}{' '}
                        {testimonial.company && `at ${testimonial.company}`}
                      </p>
                    </div>
                  </div>

                  <div className="project_img">
                    <img loading="lazy"
                      src={testimonial?.companyLogo || '/placeholder.svg'}
                      alt={testimonial?.company}
                      className="h-11 w-11 rounded-md object-contain"
                    />
                  </div>
                </div>

                <p className="mb-5 text-[13.5px] leading-relaxed tracking-wide text-gray-600 sm:text-[16px]">
                  {testimonial?.content}
                </p>

                <div
                  className={`${isMobile ? 'absolute bottom-0 left-0 right-0 p-6' : ''} flex items-center justify-between`}
                >
                  {/* <img loading="lazy"
                    src={testimonial?.companyLogo || '/placeholder.svg'}
                    alt={testimonial?.company}
                    className="h-11 w-11 rounded-md object-contain"
                  /> */}

                  {testimonial?.testimonialVideo && (
                    <button
                      type="button"
                      className="flex items-center justify-between gap-x-2 rounded-full border border-primary bg-transparent px-3 py-2.5 text-sm font-medium text-red-600 transition-colors duration-200 hover:bg-red-50"
                      onClick={() => {
                        if (typeof testimonial.testimonialVideo === 'string') {
                          setSelectedVideo(testimonial.testimonialVideo);
                        } else {
                          setSelectedVideo(null);
                        }
                        setModalOpen(true);
                      }}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                      >
                        <path
                          fill="currentColor"
                          d="M6.235 2.192A1.5 1.5 0 0 0 4 3.499v9a1.5 1.5 0 0 0 2.235 1.308l8-4.5a1.5 1.5 0 0 0 0-2.615z"
                        />
                      </svg>
                      <span>View Testimonials</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </Slider>

        <div className="flex flex-row justify-center gap-x-3 sm:hidden">
          <button
            title="Previous Slide"
            type="button"
            onClick={previous}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 bg-white shadow-md transition-colors duration-200 hover:bg-gray-100"
          >
            <ChevronLeft className="h-5 w-5 text-black" />
          </button>
          <button
            title="Next Slide"
            type="button"
            onClick={next}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 bg-white shadow-md transition-colors duration-200 hover:bg-gray-100"
          >
            <ChevronRight className="h-5 w-5 text-black" />
          </button>
        </div>
      </div>
    </section>
  );
}
