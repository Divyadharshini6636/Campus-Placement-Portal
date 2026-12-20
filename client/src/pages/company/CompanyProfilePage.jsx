import { useEffect, useState } from 'react';
import api from '../../api/axios';
import ErrorMessage from '../../components/ErrorMessage';
import LoadingSpinner from '../../components/LoadingSpinner';

const CompanyProfilePage = () => {
  const [form, setForm] = useState({ companyName: '', location: '', website: '', description: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get('/company/profile');
        setForm(res.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Could not load profile');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/company/profile', form);
      setSuccess('Profile saved successfully');
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Save failed');
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="page">
      <div className="container">
        <div className="card" style={{ maxWidth: '700px', margin: '0 auto' }}>
          <h1>Company Profile</h1>
          <ErrorMessage message={error} />
          {success && <div className="badge badge-success" style={{ marginBottom: '1rem' }}>{success}</div>}
          <form onSubmit={handleSubmit}>
            <div className="form-group"><label>Company Name</label><input name="companyName" value={form.companyName} onChange={handleChange} required /></div>
            <div className="form-group"><label>Location</label><input name="location" value={form.location} onChange={handleChange} /></div>
            <div className="form-group"><label>Website</label><input name="website" value={form.website} onChange={handleChange} /></div>
            <div className="form-group"><label>Description</label><textarea name="description" value={form.description} onChange={handleChange} rows="4" /></div>
            <button className="btn btn-primary" type="submit">Save Profile</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CompanyProfilePage;
