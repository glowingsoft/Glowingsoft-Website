import { motion } from 'framer-motion';
// import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import DynamicHeading from '../../components/common/DynamicHeading';
import { projects } from './data';
import './style.css';

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('Show All');
  const [showAll, setShowAll] = useState(false);

  const filters = [
    { label: 'Show All', value: 'Show All' },
    { label: 'Mobile App', value: 'mobile-app' },
    { label: 'Admin Panel', value: 'admin-panel' },
    { label: 'AI', value: 'ai' },
    { label: 'Fintech', value: 'fintech' },
    { label: 'Landing Page', value: 'landing_page' },
  ];

  const filteredProjects = activeFilter === 'Show All' ? projects : projects.filter((project) => project.category === activeFilter);

  const displayedProjects = showAll ? filteredProjects : filteredProjects.slice(0, 6);

  // const handleNavigate = (id: string) => {
  //   window.open(`/case-study/${id}`, '_blank');
  // };

  return (
    <>
      <section className="px-4 pt-16">
        <div className="mx-auto max-w-7xl">
          {/* <div className="mb-12 text-center sm:mb-12"> */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            // className="from-primary-50 to-secondary-50 rounded-3xl bg-gradient-to-br p-3 lg:p-12"
            className="mb-12 text-center sm:mb-12"
          >
            <h2 className="mb-6 font-righteous text-3xl text-gray-900 md:text-4xl">
              Our <DynamicHeading text="Portfolio" className="text-3xl text-primary md:text-4xl" strokeColor="#D50000" underlineOffset="0px" />
            </h2>

            <p className="text-md mx-auto max-w-5xl leading-relaxed text-gray-600 sm:text-lg">
              Explore our work in financial infrastructure, enterprise software, and AI automation. See how we&apos;ve helped FinTech
              startups and enterprises achieve measurable growth.
            </p>

            <p className="text-md mx-auto max-w-5xl leading-relaxed text-primary sm:text-lg">Explore some of our featured work below.</p>
          </motion.div>

          {/* Filter Tabs */}
          <div className="no-scrollbar filter-tabs-scroll mb-0 flex justify-start gap-0 overflow-x-auto whitespace-nowrap sm:justify-center">
            {filters.map((filter) => (
              <button
                type="button"
                key={filter.value}
                onClick={() => {
                  setActiveFilter(filter.value);
                  setShowAll(false);
                }}
                className={`filter-tab-btn cursor-pointer ${activeFilter === filter.value ? 'active-filter' : ''}`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Card Section */}
      <section className={`min-h-[70vh] bg-[#FFF3F3] px-4 ${filteredProjects.length >= 6 ? 'pb-8' : 'pb-0'} pt-8`}>
        <div className="mx-auto flex max-w-7xl flex-col">
          {/* Portfolio Grid */}
          <div className="mb-10 grid flex-1 grid-cols-1 gap-8 px-4 md:grid-cols-2 lg:grid-cols-3">
            {displayedProjects.length > 0 ? (
              displayedProjects.map((item, index) => (
                // <div
                //   key={item.id}
                //   onClick={() => handleNavigate(item.id)}
                //   className="group relative transform cursor-pointer overflow-hidden rounded-2xl bg-white shadow-lg transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
                // >
                <div
                  key={index}
                  // onClick={() => handleNavigate(item.id)}
                  className="group relative transform cursor-pointer overflow-hidden rounded-2xl bg-white shadow-lg transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
                >
                  {/* Image Container */}
                  <div className="relative h-72 overflow-hidden">
                    <img loading="lazy"
                      src={item.image || '/placeholder.svg'}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  </div>

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 translate-y-2 transform p-6 text-white transition-transform duration-300 group-hover:translate-y-0">
                    <div className="mb-2 flex items-center gap-2">
                      <h3 className="text-xl font-bold">{item.title}</h3>
                      {/* <ArrowRight className="h-5 w-5 rotate-[330deg]" /> */}
                    </div>
                    <p className="text-sm text-gray-200">{item.description}</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full flex min-h-[200px] items-center justify-center">
                <p className="text-2xl text-gray-500">No projects found</p>
              </div>
            )}
          </div>

          {/* View More / View Less Button */}
          {filteredProjects.length > 6 && (
            <div className="mt-auto text-center">
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                className="mx-auto flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-white transition-colors duration-200 hover:bg-primary/80"
              >
                {showAll ? 'View Less' : 'View More'}
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
