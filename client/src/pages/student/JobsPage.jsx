import { useEffect, useMemo, useState } from 'react';
import api from '../../api/axios';
import JobCard from '../../components/JobCard';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorMessage from '../../components/ErrorMessage';

const JobsPage = () => {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get('/jobs');
        setJobs(res.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Could not load jobs');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const filteredJobs = useMemo(() => jobs.filter((job) => {
    const matchesSearch = `${job.title} ${job.description} ${job.location}`.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'all' || job.jobType.toLowerCase() === filter.toLowerCase();
    return matchesSearch && matchesFilter;
  }), [jobs, search, filter]);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="page">
      <div className="container">
        <h1>Available Jobs</h1>
        <ErrorMessage message={error} />
        <div className="card mb-2">
          <div className="grid grid-2">
            <div className="form-group">
              <label>Search</label>
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by title or location" />
            </div>
            <div className="form-group">
              <label>Filter</label>
              <select value={filter} onChange={(e) => setFilter(e.target.value)}>
                <option value="all">All</option>
                <option value="full time">Full Time</option>
                <option value="internship">Internship</option>
              </select>
            </div>
          </div>
        </div>
        <div className="grid grid-2">
          {filteredJobs.map((job) => <JobCard key={job._id} job={job} />)}
        </div>
      </div>
    </div>
  );
};

export default JobsPage;
