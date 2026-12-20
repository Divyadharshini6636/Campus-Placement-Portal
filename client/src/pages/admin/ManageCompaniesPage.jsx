import { useEffect, useState } from 'react';
import api from '../../api/axios';
import ErrorMessage from '../../components/ErrorMessage';
import LoadingSpinner from '../../components/LoadingSpinner';

const ManageCompaniesPage = () => {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get('/admin/companies');
        setCompanies(res.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Could not load companies');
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
        <h1>Manage Companies</h1>
        <ErrorMessage message={error} />
        <div className="table-wrap">
          <table>
            <thead><tr><th>Name</th><th>Location</th><th>Website</th></tr></thead>
            <tbody>
              {companies.map((company) => (
                <tr key={company._id}><td>{company.companyName}</td><td>{company.location}</td><td>{company.website}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ManageCompaniesPage;
