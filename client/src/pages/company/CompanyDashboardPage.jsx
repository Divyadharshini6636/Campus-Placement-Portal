import { useEffect, useState } from 'react';
import api from '../../api/axios';
import DashboardCard from '../../components/DashboardCard';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorMessage from '../../components/ErrorMessage';

const CompanyDashboardPage = () => {
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const [jobsRes, applicationsRes] = await Promise.all([
          api.get('/jobs'),
          api.get('/applications/company')
        ]);
        setJobs(jobsRes.data.filter((job) => job.companyId?.companyName));
        setApplications(applicationsRes.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Could not load dashboard');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <LoadingSpinner />;

  const applicantCountByJob = jobs.map((job) => ({
    ...job,
    applicantCount: applications.filter((application) => String(application.jobId?._id) === String(job._id)).length
  }));

  return (
    <div className="page">
      <div className="container">
        <h1>Company Dashboard</h1>
        <ErrorMessage message={error} />
        <div className="grid grid-2 mt-2">
          <DashboardCard title="Posted Jobs" value={jobs.length} subtitle="Jobs currently listed" />
          <DashboardCard title="Total Applicants" value={applications.length} subtitle="Applications received" />
        </div>

        <div className="mt-2">
          <h2>Applicants by Job</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr><th>Job Title</th><th>Applicants</th></tr>
              </thead>
              <tbody>
                {applicantCountByJob.map((job) => (
                  <tr key={job._id}>
                    <td>{job.title}</td>
                    <td>{job.applicantCount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyDashboardPage;
