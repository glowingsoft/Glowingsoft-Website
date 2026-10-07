import React from 'react';
import { useParams } from 'react-router-dom';
import JobDetailsView from '../sections/careers/view/JobDetailsView';

const JobDetails: React.FC = () => {
  const { jobId } = useParams<{ jobId: string }>();
  return <JobDetailsView jobId={jobId} />;
};

export default JobDetails;
