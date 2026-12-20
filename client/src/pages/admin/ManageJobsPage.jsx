import { useEffect, useState } from 'react';
import api from '../../api/axios';
import ErrorMessage from '../../components/ErrorMessage';
import LoadingSpinner from '../../components/LoadingSpinner';

const ManageJobsPage = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get('/admin/jobs');
        setJobs(res.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Could not load jobs');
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
        <h1>Manage Jobs</h1>
        <ErrorMessage message={error} />
        <div className="table-wrap">
          <table>
            <thead><tr><th>Title</th><th>Company</th><th>Location</th></tr></thead>
            <tbody>
              {jobs.map((job) => (
                <tr key={job._id}><td>{job.title}</td><td>{job.companyId?.companyName || 'Company'}</td><td>{job.location}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ManageJobsPage;
