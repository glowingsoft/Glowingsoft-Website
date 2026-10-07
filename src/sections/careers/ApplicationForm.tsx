import { useState } from 'react';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import DynamicHeading from '../../components/common/DynamicHeading';
import './style.css';
import { useNavigate } from 'react-router-dom';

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

interface ApplicationFormProps {
  job: JobDetail;
  onBack: () => void;
}

interface FormData {
  fullName: string;
  email: string;
  phoneNumber: string;
  location: string;
  coverLetter: string;
  cv: File | null;
  experience: string;
  expectedSalary: string;
  availabilityDate: string;
  linkedinProfile: string;
  portfolioUrl: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phoneNumber?: string;
  location?: string;
  coverLetter?: string;
  cv?: string;
  experience?: string;
  expectedSalary?: string;
  availabilityDate?: string;
}

export default function ApplicationForm({ job, onBack }: ApplicationFormProps) {
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    email: '',
    phoneNumber: '',
    location: '',
    coverLetter: '',
    cv: null,
    experience: '',
    expectedSalary: '',
    availabilityDate: '',
    linkedinProfile: '',
    portfolioUrl: '',
  });
  const navigate = useNavigate();

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // Required field validations
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = 'Phone number is required';
    } else if (!/^[+]?[\d\s\-()]{10,}$/.test(formData.phoneNumber)) {
      newErrors.phoneNumber = 'Please enter a valid phone number';
    }

    if (!formData.location.trim()) {
      newErrors.location = 'Location is required';
    }

    if (!formData.coverLetter.trim()) {
      newErrors.coverLetter = 'Cover letter is required';
    } else if (formData.coverLetter.length < 100) {
      newErrors.coverLetter =
        'Cover letter should be at least 100 characters long';
    }

    if (!formData.cv) {
      newErrors.cv = 'CV/Resume is required';
    }

    if (!formData.experience.trim()) {
      newErrors.experience = 'Experience information is required';
    }

    if (!formData.expectedSalary.trim()) {
      newErrors.expectedSalary = 'Expected salary is required';
    }

    if (!formData.availabilityDate.trim()) {
      newErrors.availabilityDate = 'Availability date is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;

    if (file) {
      // Validate file type
      const allowedTypes = ['.pdf', '.doc', '.docx'];
      const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase();

      if (!allowedTypes.includes(fileExtension)) {
        setErrors((prev) => ({
          ...prev,
          cv: 'Please upload a PDF, DOC, or DOCX file',
        }));
        return;
      }

      // Validate file size (5MB max)
      if (file.size > 5 * 1024 * 1024) {
        setErrors((prev) => ({
          ...prev,
          cv: 'File size should not exceed 5MB',
        }));
        return;
      }
    }

    setFormData((prev) => ({
      ...prev,
      cv: file,
    }));

    if (errors.cv) {
      setErrors((prev) => ({
        ...prev,
        cv: undefined,
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Here you would typically send the form data to your backend
      console.log('Form submitted:', formData);

      setIsSubmitted(true);
    } catch (error) {
      console.error('Error submitting form:', error);
      alert(
        'There was an error submitting your application. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleNavigate = () => {
    navigate('/careers');
    window.scrollTo(0, 0);
  };

  if (isSubmitted) {
    return (
      <section className="applyNowSectionBg flex min-h-screen items-center justify-center px-4 py-10 sm:py-16">
        <div className="mx-auto w-full max-w-3xl">
          <Card className="p-8 text-center shadow-xl">
            <div className="mb-6">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                <svg
                  className="h-8 w-8 text-green-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <h2 className="mb-4 text-2xl font-bold text-gray-900">
                Application Submitted Successfully!
              </h2>
              <p className="mb-6 text-gray-600">
                Thank you for your interest in the <strong>{job.title}</strong>{' '}
                position. We have received your application and our HR team will
                review it shortly.
              </p>
              <div className="flex justify-center gap-4 space-y-3 sm:flex-row sm:space-y-0">
                <Button
                  onClick={onBack}
                  className="w-full bg-primary text-white hover:bg-primary/80 sm:w-auto"
                >
                  View Job Details
                </Button>
                <Button
                  variant="outline"
                  onClick={handleNavigate}
                  className="w-full border-primary text-primary hover:bg-primary hover:text-white sm:w-auto"
                >
                  Browse More Jobs
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>
    );
  }

  return (
    <section className="applyNowSectionBg min-h-screen px-4 py-10 sm:py-16">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 mt-10 text-center">
          <h1 className="mb-4 font-righteous text-3xl text-gray-900 md:text-4xl">
            <DynamicHeading
              text="Apply"
              className="text-3xl text-primary md:text-4xl"
              strokeColor="#D50000"
              underlineOffset="6px"
            />{' '}
            for Position
          </h1>
          <h2 className="text-xl font-semibold text-gray-700">{job.title}</h2>
          <p className="mt-2 text-gray-600">
            {job.department} • {job.location}
          </p>
        </div>

        {/* Application Form */}
        <Card className="p-6 shadow-xl sm:p-8">
          <form data-glw-capture="career-application-form" onSubmit={handleSubmit} className="space-y-6">
            {/* Personal Information */}
            <div>
              <h3 className="mb-4 text-lg font-semibold text-gray-900">
                Personal Information
              </h3>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    className={`mt-1 w-full rounded-lg border px-3 py-2 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-red-500 ${
                      errors.fullName ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Enter your full name"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`mt-1 w-full rounded-lg border px-3 py-2 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-red-500 ${
                      errors.email ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Enter your email address"
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="phoneNumber"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phoneNumber"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleInputChange}
                    className={`mt-1 w-full rounded-lg border px-3 py-2 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-red-500 ${
                      errors.phoneNumber ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Enter your phone number"
                  />
                  {errors.phoneNumber && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.phoneNumber}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="location"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Current Location *
                  </label>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    className={`mt-1 w-full rounded-lg border px-3 py-2 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-red-500 ${
                      errors.location ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Enter your current location"
                  />
                  {errors.location && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.location}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Professional Information */}
            <div>
              <h3 className="mb-4 text-lg font-semibold text-gray-900">
                Professional Information
              </h3>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="experience"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Years of Experience *
                  </label>
                  <select
                    id="experience"
                    name="experience"
                    value={formData.experience}
                    onChange={handleInputChange}
                    className={`mt-1 w-full rounded-lg border px-3 py-2 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-red-500 ${
                      errors.experience ? 'border-red-500' : 'border-gray-300'
                    }`}
                  >
                    <option value="">Select experience level</option>
                    <option value="0-1">0-1 years</option>
                    <option value="1-3">1-3 years</option>
                    <option value="3-5">3-5 years</option>
                    <option value="5-8">5-8 years</option>
                    <option value="8+">8+ years</option>
                  </select>
                  {errors.experience && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.experience}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="expectedSalary"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Expected Salary *
                  </label>
                  <input
                    type="text"
                    id="expectedSalary"
                    name="expectedSalary"
                    value={formData.expectedSalary}
                    onChange={handleInputChange}
                    className={`mt-1 w-full rounded-lg border px-3 py-2 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-red-500 ${
                      errors.expectedSalary
                        ? 'border-red-500'
                        : 'border-gray-300'
                    }`}
                    placeholder="e.g., PKR 80,000 - 120,000"
                  />
                  {errors.expectedSalary && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.expectedSalary}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="availabilityDate"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Available From *
                  </label>
                  <input
                    type="date"
                    id="availabilityDate"
                    name="availabilityDate"
                    value={formData.availabilityDate}
                    onChange={handleInputChange}
                    min={new Date().toISOString().split('T')[0]}
                    className={`mt-1 w-full rounded-lg border px-3 py-2 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-red-500 ${
                      errors.availabilityDate
                        ? 'border-red-500'
                        : 'border-gray-300'
                    }`}
                  />
                  {errors.availabilityDate && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.availabilityDate}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="linkedinProfile"
                    className="block text-sm font-medium text-gray-700"
                  >
                    LinkedIn Profile
                  </label>
                  <input
                    type="url"
                    id="linkedinProfile"
                    name="linkedinProfile"
                    value={formData.linkedinProfile}
                    onChange={handleInputChange}
                    className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-red-500"
                    placeholder="https://linkedin.com/in/yourprofile"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="portfolioUrl"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Portfolio/Website URL
                  </label>
                  <input
                    type="url"
                    id="portfolioUrl"
                    name="portfolioUrl"
                    value={formData.portfolioUrl}
                    onChange={handleInputChange}
                    className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-red-500"
                    placeholder="https://yourportfolio.com"
                  />
                </div>
              </div>
            </div>

            {/* CV Upload */}
            <div>
              <h3 className="mb-4 text-lg font-semibold text-gray-900">
                Documents
              </h3>
              <div>
                <label
                  htmlFor="cv"
                  className="block text-sm font-medium text-gray-700"
                >
                  Upload CV/Resume *
                </label>
                <div className="mt-1">
                  <input
                    type="file"
                    id="cv"
                    name="cv"
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileChange}
                    className={`w-full rounded-lg border px-3 py-2 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-red-500 ${
                      errors.cv ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  <p className="mt-1 text-xs text-gray-500">
                    Accepted formats: PDF, DOC, DOCX. Max size: 5MB
                  </p>
                  {formData.cv && (
                    <p className="mt-1 text-sm text-green-600">
                      Selected: {formData.cv.name} (
                      {Math.round(formData.cv.size / 1024)} KB)
                    </p>
                  )}
                  {errors.cv && (
                    <p className="mt-1 text-sm text-red-600">{errors.cv}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Cover Letter */}
            <div>
              <label
                htmlFor="coverLetter"
                className="block text-sm font-medium text-gray-700"
              >
                Cover Letter *
              </label>
              <textarea
                id="coverLetter"
                name="coverLetter"
                rows={6}
                value={formData.coverLetter}
                onChange={handleInputChange}
                className={`mt-1 w-full rounded-lg border px-3 py-2 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-red-500 ${
                  errors.coverLetter ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="Tell us why you're interested in this position and why you'd be a great fit for our team..."
              />
              <p className="mt-1 text-xs text-gray-500">
                {formData.coverLetter.length}/1000 characters (minimum 100
                required)
              </p>
              {errors.coverLetter && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.coverLetter}
                </p>
              )}
            </div>

            {/* Submit Button */}
            <div className="border-t border-gray-200 pt-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:justify-between">
                <Button
                  type="button"
                  variant="outline"
                  onClick={onBack}
                  className="border-gray-300 text-gray-700 hover:bg-gray-50"
                >
                  Back to Job Details
                </Button>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-primary text-white hover:bg-primary/80 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <svg
                        className="mr-2 h-4 w-4 animate-spin"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="m4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                      Submitting Application...
                    </>
                  ) : (
                    'Submit Application'
                  )}
                </Button>
              </div>
            </div>
          </form>
        </Card>
      </div>
    </section>
  );
}
