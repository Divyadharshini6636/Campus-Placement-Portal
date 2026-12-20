import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../api/axios';
import ErrorMessage from '../../components/ErrorMessage';
import LoadingSpinner from '../../components/LoadingSpinner';

const ViewApplicantsPage = () => {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadApplications = async () => {
    try {
      const res = await api.get('/applications/company');
      setApplications(res.data.filter((application) => application.jobId?._id === jobId));
    } catch (err) {
      setError(err.response?.data?.message || 'Could not load applicants');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadApplications();
  }, [jobId]);

  const handleStatusChange = async (applicationId, status) => {
    try {
      await api.patch(`/applications/${applicationId}/status`, { status });
      loadApplications();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not update status');
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="page">
      <div className="container">
        <h1>View Applicants</h1>
        <ErrorMessage message={error} />
        <button className="btn btn-secondary mt-2" onClick={() => navigate('/company/manage-jobs')}>Back to Manage Jobs</button>
        <div className="table-wrap mt-2">
          <table>
            <thead>
              <tr>
                <th>Student Name</th>
                <th>Email</th>
                <th>Job Title</th>
                <th>Applied Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((application) => (
                <tr key={application._id}>
                  <td>{application.studentId?.name || 'Student'}</td>
                  <td>{application.studentId?.email || 'N/A'}</td>
                  <td>{application.studentProfile?.qualification || 'N/A'}</td>
                  <td>{(application.studentProfile?.skills || []).join(', ') || 'N/A'}</td>
                  <td>{application.studentProfile?.resume ? <a href={application.studentProfile.resume} target="_blank" rel="noreferrer">View</a> : 'N/A'}</td>
                  <td>{new Date(application.appliedAt).toLocaleDateString()}</td>
                  <td>{application.status}</td>
                  <td>
                    <select value={application.status} onChange={(e) => handleStatusChange(application._id, e.target.value)}>
                      <option value="applied">Applied</option>
                      <option value="under review">Under Review</option>
                      <option value="accepted">Accepted</option>
                      <option value="rejected">Rejected</option>
                    </select>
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

export default ViewApplicantsPage;
