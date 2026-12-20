import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api from '../../api/axios';
import ErrorMessage from '../../components/ErrorMessage';
import LoadingSpinner from '../../components/LoadingSpinner';
import { useAuth } from '../../context/AuthContext';

const JobDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get(`/jobs/${id}`);
        setJob(res.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Could not load job');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  const handleApply = async () => {
    if (!user || user.role !== 'student') {
      setError('Please log in as a student to apply for this job.');
      return;
    }

    try {
      await api.post('/applications', { jobId: id });
      setSuccess('Application submitted successfully.');
      setError('');
      setTimeout(() => navigate('/student/applied-jobs'), 800);
    } catch (err) {
      setError(err.response?.data?.message || 'Application failed');
      setSuccess('');
    }
  };

  if (loading) return <LoadingSpinner />;

  if (!job) {
    return (
      <div className="page">
        <div className="container">
          <div className="card">
            <h1>Job not found</h1>
            <p className="small">The job may have been removed or the link is incorrect.</p>
            <Link className="btn btn-primary" to="/student/jobs">Back to Jobs</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="container">
        <div className="card" style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', alignItems: 'flex-start' }}>
            <div>
              <h1>{job.title}</h1>
              <p className="small" style={{ margin: '0.3rem 0' }}>{job.companyId?.companyName} • {job.location}</p>
              <p className="small">{job.companyId?.website || 'No website provided'}</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p className="badge badge-info">{job.jobType}</p>
              <p className="small mt-1">Last Date: {new Date(job.lastDate).toLocaleDateString()}</p>
            </div>
          </div>

          <ErrorMessage message={error} />
          {success && <div className="badge badge-success" style={{ marginBottom: '1rem' }}>{success}</div>}

          <section style={{ marginTop: '1.5rem' }}>
            <h2>Job Summary</h2>
            <p>{job.description}</p>
          </section>

          <div className="grid grid-2 mt-2">
            <div className="card" style={{ padding: '1rem' }}>
              <h3>Required Skills</h3>
              <p>{(job.requiredSkills || []).join(', ')}</p>
            </div>
            <div className="card" style={{ padding: '1rem' }}>
              <h3>Details</h3>
              <p><strong>Qualification:</strong> {job.qualification}</p>
              <p><strong>Package:</strong> {job.package}</p>
              <p><strong>Location:</strong> {job.location}</p>
            </div>
          </div>

          <section className="mt-2">
            <h3>Company Overview</h3>
            <div className="card" style={{ padding: '1rem' }}>
              <p><strong>Name:</strong> {job.companyId?.companyName}</p>
              <p><strong>Location:</strong> {job.companyId?.location}</p>
              <p><strong>Website:</strong> <a href={job.companyId?.website || '#'} target="_blank" rel="noreferrer">{job.companyId?.website || 'Not provided'}</a></p>
              <p><strong>Description:</strong> {job.companyId?.description || 'Company description not available.'}</p>
            </div>
          </section>

          <div style={{ marginTop: '1.5rem' }}>
            {!user || user.role !== 'student' ? (
              <div>
                <p className="small">Login as a student to apply for this job.</p>
                <Link className="btn btn-primary" to="/login">Login to Apply</Link>
              </div>
            ) : (
              <button className="btn btn-primary mt-2" onClick={handleApply}>Apply Now</button>
            )}
            <Link className="btn btn-secondary mt-2" to="/student/jobs" style={{ marginLeft: '0.8rem' }}>
              Back to Jobs
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetailsPage;
