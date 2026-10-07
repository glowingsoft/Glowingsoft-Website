import heroLayer from '../../assets/images/heroSection/heroLayer.png';
import { Button } from '../../components/ui/Button';
import VideoFile from '../../assets/video/heroSectionVideo.mp4';

const HeroSection = () => {
  return (
    <div className="">
      {/* Background video */}
      <video
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src={VideoFile} type="video/mp4" />
      </video>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30"></div>

      <section className="relative flex min-h-[87vh] items-center justify-start overflow-hidden sm:min-h-[100vh]">
        {/* Content */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-0 lg:px-0">
          <div className="max-w-3xl">
            <h1 className="mb-3 font-righteous text-[1.85rem] leading-[1.3] text-white sm:text-5xl lg:text-5xl lg:leading-[1.3]">
              Empowering Digital Growth with Advanced{' '}
              <span className="border-x border-primary bg-primary/40 px-2">
                Mobile App & Web Development
              </span>
            </h1>

            <p className="mb-8 text-lg leading-relaxed text-white/90 sm:text-lg">
              {/* Glowingsoft builds secure, scalable web and mobile apps that turn
              digital challenges into business growth. */}
              We create high-quality mobile applications, low-cost websites, and
              enterprise-grade digital solutions that help your business grow.
              Our team specializes in iOS and Android app development,
              cross-platform apps, responsive web design, SEO, and AI solutions.
              At Glowingsoft Technologies, we are your trusted digital partner.
            </p>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Button
                variant="primary"
                className="flex items-center justify-center px-5 py-2.5"
              >
                Let’s Build Together
              </Button>
              <Button
                variant="outline"
                className="flex items-center justify-center gap-2 rounded-2xl bg-transparent px-5 py-2.5 text-white"
              >
                Learn More{' '}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="23"
                  height="23"
                  className="text-primary"
                  viewBox="0 0 25 25"
                >
                  <path
                    fill="currentColor"
                    d="M21.08 12.519a.75.75 0 0 1-.22.51l-5.996 6.001a.75.75 0 0 1-1.061-1.06l4.72-4.724H4.328a.75.75 0 0 1 0-1.5h14.188L13.803 7.03a.75.75 0 1 1 1.06-1.06l5.95 5.953a.75.75 0 0 1 .266.596"
                  />
                </svg>
              </Button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-10 left-0 right-0 hidden h-[3rem] sm:block">
          <img src={heroLayer} alt="" width="1440" height="48" />
        </div>
      </section>
    </div>
  );
};

export default HeroSection;
