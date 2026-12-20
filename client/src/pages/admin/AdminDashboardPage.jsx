import { useEffect, useState } from 'react';
import api from '../../api/axios';
import DashboardCard from '../../components/DashboardCard';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorMessage from '../../components/ErrorMessage';

const AdminDashboardPage = () => {
  const [stats, setStats] = useState({ students: 0, companies: 0, jobs: 0, applications: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get('/admin/stats');
        setStats(res.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Could not load dashboard stats');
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
        <h1>Admin Dashboard</h1>
        <ErrorMessage message={error} />
        <div className="grid grid-3 mt-2">
          <DashboardCard title="Total Students" value={stats.students} subtitle="Registered users" />
          <DashboardCard title="Total Companies" value={stats.companies} subtitle="Company accounts" />
          <DashboardCard title="Total Jobs" value={stats.jobs} subtitle="Active job posts" />
          <DashboardCard title="Total Applications" value={stats.applications} subtitle="Applications received" />
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardPage;
