import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DynamicHeading from '../../../components/common/DynamicHeading';
import { Button } from '../../../components/ui/Button';
import { Card } from '../../../components/ui/Card';
import { extendedJobData } from '../../../data/MockData';
import ApplicationForm from '../ApplicationForm';
import '../style.css';

interface JobDetailsViewProps {
  jobId?: string;
}

interface JobDetail {
  id: number;
  title: string;
  type: string;
  department: string;
  employmentType: string;
  location: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  qualifications: string[];
  benefits: string[];
  salary?: string;
  experience: string;
}

export default function JobDetailsView({ jobId }: JobDetailsViewProps) {
  const navigate = useNavigate();
  const [selectedJob, setSelectedJob] = useState<JobDetail | null>(null);
  const [showApplicationForm, setShowApplicationForm] = useState(false);

  useEffect(() => {
    if (jobId) {
      const jobIndex = parseInt(jobId) - 1;
      if (jobIndex >= 0 && jobIndex < extendedJobData.length) {
        setSelectedJob(extendedJobData[jobIndex]);
      } else {
        navigate('/careers');
      }
    } else {
      navigate('/careers');
    }
  }, [jobId, navigate]);

  const handleApplyNow = () => {
    window.scrollTo(0, 0);
    setShowApplicationForm(true);
  };

  const handleBackToCareers = () => {
    navigate('/careers');
  };

  const handleGoBack = () => {
    window.scrollTo(0, 0);
    setShowApplicationForm(false);
  };

  if (!selectedJob) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900">Job not found</h2>
          <p className="mt-2 text-gray-600">
            The job you're looking for doesn't exist.
          </p>
          <Button
            onClick={handleBackToCareers}
            className="mt-4 bg-primary text-white hover:bg-primary/80"
          >
            Back to Careers
          </Button>
        </div>
      </div>
    );
  }

  if (showApplicationForm) {
    return <ApplicationForm job={selectedJob} onBack={handleGoBack} />;
  }

  return (
    <section className="applyNowSectionBg min-h-screen px-4 py-10 sm:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 mt-10">
          <div className="text-center">
            <h1 className="mb-4 font-righteous text-3xl text-gray-900 md:text-4xl">
              <DynamicHeading
                text="Job"
                className="text-3xl text-primary md:text-4xl"
                strokeColor="#D50000"
                underlineOffset="6px"
              />{' '}
              Details
            </h1>
          </div>
        </div>

        {/* Job Overview Card */}
        <Card className="mb-8 p-6 shadow-xl sm:p-8">
          <div className="border-b border-gray-200 pb-6">
            <h2 className="mb-4 text-2xl font-bold text-gray-900 lg:text-3xl">
              {selectedJob.title}
            </h2>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <span className="block text-sm font-medium text-gray-500">
                  Type
                </span>
                <span className="text-lg font-semibold text-primary">
                  {selectedJob.type}
                </span>
              </div>
              <div>
                <span className="block text-sm font-medium text-gray-500">
                  Department
                </span>
                <span className="text-lg font-semibold text-gray-900">
                  {selectedJob.department}
                </span>
              </div>
              <div>
                <span className="block text-sm font-medium text-gray-500">
                  Employment
                </span>
                <span className="text-lg font-semibold text-gray-900">
                  {selectedJob.employmentType}
                </span>
              </div>
              <div>
                <span className="block text-sm font-medium text-gray-500">
                  Location
                </span>
                <span className="text-lg font-semibold text-gray-900">
                  {selectedJob.location}
                </span>
              </div>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <span className="block text-sm font-medium text-gray-500">
                  Experience Required
                </span>
                <span className="text-lg font-semibold text-gray-900">
                  {selectedJob.experience}
                </span>
              </div>
              <div>
                <span className="block text-sm font-medium text-gray-500">
                  Salary
                </span>
                <span className="text-lg font-semibold text-gray-900">
                  {selectedJob.salary}
                </span>
              </div>
            </div>
          </div>

          <div className="pt-6">
            <Button
              onClick={handleApplyNow}
              className="w-full bg-primary text-white hover:bg-primary/80 sm:w-auto"
            >
              Apply Now
            </Button>
          </div>
        </Card>

        {/* Job Description */}
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-8">
            {/* Description */}
            <Card className="p-6 shadow-lg">
              <h3 className="mb-4 text-xl font-bold text-gray-900">
                Job Description
              </h3>
              <p className="leading-relaxed text-gray-700">
                {selectedJob.description}
              </p>
            </Card>

            {/* Responsibilities */}
            <Card className="p-6 shadow-lg">
              <h3 className="mb-4 text-xl font-bold text-gray-900">
                Key Responsibilities
              </h3>
              <ul className="space-y-2">
                {selectedJob.responsibilities.map((responsibility, index) => (
                  <li key={index} className="flex items-start">
                    <span className="mr-2 mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-primary"></span>
                    <span className="text-gray-700">{responsibility}</span>
                  </li>
                ))}
              </ul>
            </Card>

            {/* Benefits */}
            <Card className="p-6 shadow-lg">
              <h3 className="mb-4 text-xl font-bold text-gray-900">
                Benefits & Perks
              </h3>
              <ul className="space-y-2">
                {selectedJob.benefits.slice(3, 4).map((benefit, index) => (
                  <li key={index} className="flex items-start">
                    <span className="mr-2 mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-green-500"></span>
                    <span className="text-gray-700">{benefit}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          <div className="space-y-8">
            {/* Requirements */}
            <Card className="p-6 shadow-lg">
              <h3 className="mb-4 text-xl font-bold text-gray-900">
                Requirements
              </h3>
              <ul className="space-y-2">
                {selectedJob.requirements.map((requirement, index) => (
                  <li key={index} className="flex items-start">
                    <span className="mr-2 mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-primary"></span>
                    <span className="text-gray-700">{requirement}</span>
                  </li>
                ))}
              </ul>
            </Card>

            {/* Qualifications */}
            <Card className="p-6 shadow-lg">
              <h3 className="mb-4 text-xl font-bold text-gray-900">
                Preferred Qualifications
              </h3>
              <ul className="space-y-2">
                {selectedJob.qualifications.map((qualification, index) => (
                  <li key={index} className="flex items-start">
                    <span className="mr-2 mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-blue-500"></span>
                    <span className="text-gray-700">{qualification}</span>
                  </li>
                ))}
              </ul>
            </Card>

            {/* Apply Again */}
            <Card className="p-6 shadow-lg">
              <h3 className="mb-4 text-xl font-bold text-gray-900">
                Ready to Apply?
              </h3>
              <p className="mb-4 text-gray-700">
                If you're excited about this opportunity and meet the
                requirements, we'd love to hear from you!
              </p>
              <Button
                onClick={handleApplyNow}
                className="w-full bg-primary text-white hover:bg-primary/80"
              >
                Apply for this Position
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
