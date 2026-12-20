import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import DashboardCard from '../../components/DashboardCard';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorMessage from '../../components/ErrorMessage';

const StudentDashboardPage = () => {
  const [profile, setProfile] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [profileRes, jobsRes, appRes] = await Promise.all([
          api.get('/students/profile'),
          api.get('/jobs'),
          api.get('/applications/student')
        ]);
        setProfile(profileRes.data);
        setJobs(jobsRes.data);
        setApplications(appRes.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load dashboard');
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
        <h1>Student Dashboard</h1>
        <ErrorMessage message={error} />
        <p className="small">Welcome back! Keep your profile updated to improve your chances.</p>
        <div className="grid grid-3 mt-2">
          <DashboardCard title="Profile Completion" value={`${Math.min(100, (profile?.skills?.length || 0) * 20 + 40)}%`} subtitle="Complete your profile" />
          <DashboardCard title="Available Jobs" value={jobs.length} subtitle="Open opportunities" />
          <DashboardCard title="Total Applied Jobs" value={applications.length} subtitle="Applications sent" />
        </div>
        <div className="mt-2">
          <Link to="/student/applied-jobs" className="btn btn-primary">View Applied Jobs</Link>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboardPage;
