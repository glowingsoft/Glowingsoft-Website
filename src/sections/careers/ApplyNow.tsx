import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DynamicHeading from '../../components/common/DynamicHeading';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { extendedJobData } from '../../data/MockData';
import './style.css';

const countries = [
  { value: 'lahore', label: 'Lahore' },
  // { value: 'karachi', label: 'Karachi' },
  // { value: 'islamabad', label: 'Islamabad' },
];

export default function ApplyNow() {
  const navigate = useNavigate();
  const [dropdownStates, setDropdownStates] = useState({
    country: false,
    city: false,
  });

  const [formData, setFormData] = useState({ job: '', country: '', city: '' });
  const [filteredJobs, setFilteredJobs] = useState(extendedJobData);
  const [searchTerm, setSearchTerm] = useState('');

  // Handle manual search (though auto-search via useEffect makes this optional)
  const handleSearch = () => {
    let filtered = extendedJobData;

    // Filter by job title if search term exists
    if (searchTerm.trim()) {
      filtered = filtered.filter(
        (job) =>
          job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          job.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
          job.type.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by location if country is selected
    if (formData.country) {
      filtered = filtered.filter((job) =>
        job.location.toLowerCase().includes(formData.country.toLowerCase())
      );
    }

    setFilteredJobs(filtered);
  };

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      let filtered = extendedJobData;

      if (searchTerm.trim()) {
        filtered = filtered.filter(
          (job) =>
            job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            job.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
            job.type.toLowerCase().includes(searchTerm.toLowerCase())
        );
      }

      if (formData.country) {
        filtered = filtered.filter((job) =>
          job.location.toLowerCase().includes(formData.country.toLowerCase())
        );
      }

      setFilteredJobs(filtered);
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [searchTerm, formData.country]);

  useEffect(() => {
    if (!searchTerm && !formData.country) {
      setFilteredJobs(extendedJobData);
    }
  }, [searchTerm, formData.country]);

  const toggleDropdown = (type: 'country' | 'city') => {
    setDropdownStates((prev) => ({
      ...prev,
      [type]: !prev[type],
    }));
  };

  const selectOption = (type: 'country' | 'city', value: string) => {
    setFormData((prev) => ({
      ...prev,
      [type]: value,
    }));
    setDropdownStates((prev) => ({
      ...prev,
      [type]: false,
    }));
  };

  const ChevronDown = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20"
      fill="currentColor"
      {...props}
    >
      <path
        fillRule="evenodd"
        d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
        clipRule="evenodd"
      />
    </svg>
  );

  return (
    <>
      <section className="applyNowSectionBg px-4 py-10 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <h2 className="mb-6 font-righteous text-3xl text-gray-900 md:text-4xl">
              <DynamicHeading
                text="Apply"
                className="text-3xl text-primary md:text-4xl"
                strokeColor="#D50000"
                underlineOffset="6px"
              />{' '}
              Now
            </h2>
            <p className="text-md mx-auto max-w-4xl leading-relaxed text-gray-600 sm:text-lg">
              Being a part of Glowingsoft Technologies means being a part of an
              innovative organization that positively impacts consumers
              worldwide.
            </p>
          </div>

          <div className="flex flex-col items-center justify-center gap-4 pb-5 md:flex-row md:gap-5">
            <input
              type="text"
              placeholder="Enter Job Title"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleSearch();
                }
              }}
              className="w-full rounded-lg border border-gray-300 px-3 py-2.5 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-red-500"
            />

            <div className="relative w-full">
              <button
                type="button"
                onClick={() => toggleDropdown('country')}
                className="flex w-full items-center justify-between rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-left focus:border-transparent focus:outline-none focus:ring-2 focus:ring-red-500"
              >
                <span
                  className={
                    formData.country ? 'text-gray-900' : 'text-gray-500'
                  }
                >
                  {formData.country
                    ? countries.find((c) => c.value === formData.country)?.label
                    : 'Select Location'}
                </span>
                <ChevronDown className="h-4 w-4 text-gray-400" />
              </button>
              {dropdownStates.country && (
                <div className="absolute z-10 mt-1 w-full rounded-md border border-gray-300 bg-white shadow-lg">
                  {countries.map((country) => (
                    <button
                      key={country.value}
                      type="button"
                      onClick={() => selectOption('country', country.value)}
                      className="w-full px-3 py-2 text-left hover:bg-gray-100 focus:bg-gray-100 focus:outline-none"
                    >
                      {country.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredJobs.length > 0 ? (
              filteredJobs?.map((data, idx) => (
                <Card
                  key={idx}
                  className="relative flex flex-col rounded-xl p-6 shadow-xl transition-shadow duration-300 hover:shadow-2xl sm:p-7"
                >
                  <div className="content flex-1">
                    <h3 className="text-xl font-medium text-gray-900 lg:text-2xl">
                      {data?.title}
                    </h3>
                    <p className="mb-3 h-[3px] w-14 bg-primary"></p>

                    <p className="mb-2 text-[16px] leading-7 text-gray-500">
                      <span className="text-primary">{data?.type}, </span>
                      <span>
                        {data?.department}, {data?.employmentType}
                      </span>
                    </p>

                    <p className="mb-12 text-[16px] leading-7 text-gray-500 sm:mb-6">
                      <span>{data?.location}</span>
                    </p>
                  </div>

                  <div className="flex items-center justify-between">
                    <Button
                      variant="outline"
                      onClick={() => navigate(`/job-details/${idx + 1}`)}
                      className="rounded-lg border border-primary bg-primary text-white hover:bg-primary/80 hover:text-white"
                    >
                      Apply Now
                    </Button>
                  </div>
                </Card>
              ))
            ) : (
              <div className="col-span-full py-12 text-center">
                <div className="text-gray-500">
                  <svg
                    className="mx-auto mb-4 h-12 w-12 text-gray-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                  <h3 className="mb-2 text-lg font-medium text-gray-900">
                    No jobs found
                  </h3>
                  <p className="text-gray-500">
                    Try adjusting your search criteria or browse all available
                    positions.
                  </p>
                  <button
                    onClick={() => {
                      setSearchTerm('');
                      setFormData({ job: '', country: '', city: '' });
                      setFilteredJobs(extendedJobData);
                    }}
                    className="mt-4 font-medium text-red-600 hover:text-red-700"
                  >
                    Clear filters
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
