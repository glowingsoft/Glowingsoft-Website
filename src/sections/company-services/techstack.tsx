import { Link } from "react-router-dom";

const TechStack = ({heading, description, services}:any) => {


  return (
    <section className="py-12 px-4 sm:py-16 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 text-center sm:mb-16">
            <h2 className="mb-6 font-righteous text-2xl text-gray-900 sm:text-3xl md:text-3xl">
              {heading}{' '}
              <span className="text-red-600">we are working on</span>
            </h2>

            <p className="text-md mx-auto max-w-6xl leading-relaxed text-gray-600 sm:text-lg">
              {description}
            </p>
          </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {services.map((service:any, index:number) => (
            <Link
              key={index}
              to={service.url}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl"
            >
              {/* Icon */}
              <div className="mb-5 flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl border border-gray-100 bg-gray-50 transition-colors duration-300 group-hover:bg-primary/5">
                {service.icon}
              </div>

              <h3 className="mb-3 text-xl font-bold leading-tight text-gray-900">
                {service.title}
              </h3>

              {/* Description */}
              <p className="mb-6 flex-1 text-base leading-relaxed text-gray-600 line-clamp-4">
                {service.description}
              </p>

              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                Explore
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  <path
                    fill="currentColor"
                    d="M21.08 12.519a.75.75 0 0 1-.22.51l-5.996 6.001a.75.75 0 0 1-1.061-1.06l4.72-4.724H4.328a.75.75 0 0 1 0-1.5h14.188L13.803 7.03a.75.75 0 1 1 1.06-1.06l5.95 5.953a.75.75 0 0 1 .266.596"
                  />
                </svg>
              </span>

              {/* red bottom border */}
              <div className="absolute inset-x-0 bottom-0 h-1 bg-primary transition-all duration-300 group-hover:h-1.5"></div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;