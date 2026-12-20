import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axios';
import ErrorMessage from '../../components/ErrorMessage';
import LoadingSpinner from '../../components/LoadingSpinner';

const ManageJobsPage = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const loadJobs = async () => {
    try {
      const res = await api.get('/jobs');
      setJobs(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not load jobs');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadJobs(); }, []);

  const handleDelete = async (id) => {
    try {
      await api.delete(`/jobs/${id}`);
      loadJobs();
    } catch (err) {
      setError(err.response?.data?.message || 'Delete failed');
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="page">
      <div className="container">
        <h1>Manage Jobs</h1>
        <ErrorMessage message={error} />
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Title</th><th>Location</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {jobs.map((job) => (
                <tr key={job._id}>
                  <td>{job.title}</td>
                  <td>{job.location}</td>
                  <td>
                    <button className="btn btn-secondary" style={{ marginRight: '0.5rem' }}>Edit</button>
                    <button className="btn btn-primary" style={{ marginRight: '0.5rem' }} onClick={() => navigate(`/company/jobs/${job._id}/applicants`)}>View Applicants</button>
                    <button className="btn btn-primary" onClick={() => handleDelete(job._id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ManageJobsPage;
