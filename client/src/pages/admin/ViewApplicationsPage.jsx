import { useEffect, useState } from 'react';
import api from '../../api/axios';
import ErrorMessage from '../../components/ErrorMessage';
import LoadingSpinner from '../../components/LoadingSpinner';

const ViewApplicationsPage = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const loadApplications = async () => {
    try {
      const res = await api.get('/applications/admin');
      setApplications(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not load applications');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadApplications();
  }, []);

  const filteredApplications = applications.filter((app) => {
    const searchValue = search.toLowerCase();
    const matchesSearch = !searchValue || [
      app.studentId?.name,
      app.studentId?.email,
      app.jobId?.companyId?.companyName,
      app.jobId?.title
    ].some((value) => String(value || '').toLowerCase().includes(searchValue));

    const matchesStatus = statusFilter === 'all' || app.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  if (loading) return <LoadingSpinner />;

  return (
    <div className="page">
      <div className="container">
        <h1>View Applications</h1>
        <ErrorMessage message={error} />
        <div className="grid grid-2 mt-2">
          <div className="form-group">
            <label>Search</label>
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Student, company or job" />
          </div>
          <div className="form-group">
            <label>Status</label>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="all">All</option>
              <option value="applied">Applied</option>
              <option value="under review">Under Review</option>
              <option value="accepted">Accepted</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Student Name</th>
                <th>Student Email</th>
                <th>Company Name</th>
                <th>Job Title</th>
                <th>Package</th>
                <th>Location</th>
                <th>Applied Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredApplications.map((app) => (
                <tr key={app._id}>
                  <td>{app.studentId?.name || 'Student'}</td>
                  <td>{app.studentId?.email || 'N/A'}</td>
                  <td>{app.companyId?.companyName || 'Company'}</td>
                  <td>{app.jobId?.title || 'Job'}</td>
                  <td>{app.jobId?.package || 'N/A'}</td>
                  <td>{app.jobId?.location || 'N/A'}</td>
                  <td>{new Date(app.appliedAt || app.appliedDate).toLocaleDateString()}</td>
                  <td>{app.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ViewApplicationsPage;
