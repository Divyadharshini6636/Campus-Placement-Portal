import { useEffect, useState } from 'react';
import api from '../../api/axios';
import ErrorMessage from '../../components/ErrorMessage';
import LoadingSpinner from '../../components/LoadingSpinner';

const AppliedJobsPage = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get('/applications/student');
        setApplications(res.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Could not load applications');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="page">
      <div className="container">
        <h1>Applied Jobs</h1>
        <ErrorMessage message={error} />
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Job Title</th><th>Company Name</th><th>Location</th><th>Package</th><th>Job Type</th><th>Applied Date</th><th>Status</th></tr>
            </thead>
            <tbody>
              {applications.map((app) => (
                <tr key={app._id}>
                  <td>{app.jobId?.title || 'Job'}</td>
                  <td>{app.jobId?.companyId?.companyName || 'Company'}</td>
                  <td>{app.jobId?.location || 'N/A'}</td>
                  <td>{app.jobId?.package || 'N/A'}</td>
                  <td>{app.jobId?.jobType || 'N/A'}</td>
                  <td>{new Date(app.appliedAt).toLocaleDateString()}</td>
                  <td><span className="badge badge-info">{app.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AppliedJobsPage;
