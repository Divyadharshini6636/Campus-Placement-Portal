import { useEffect, useState } from 'react';
import api from '../../api/axios';
import ErrorMessage from '../../components/ErrorMessage';
import LoadingSpinner from '../../components/LoadingSpinner';

const StudentProfilePage = () => {
  const [form, setForm] = useState({
    phone: '',
    department: '',
    cgpa: '',
    skills: '',
    graduationYear: '',
    resume: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(true);
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const [profileRes, applicationsRes] = await Promise.all([
          api.get('/students/profile'),
          api.get('/applications/student')
        ]);

        setForm({
          phone: profileRes.data.phone || '',
          department: profileRes.data.department || '',
          cgpa: profileRes.data.cgpa || '',
          skills: (profileRes.data.skills || []).join(', '),
          graduationYear: profileRes.data.graduationYear || '',
          resume: profileRes.data.resume || ''
        });
        setApplications(applicationsRes.data || []);
      } catch (err) {
        setError(err.response?.data?.message || 'Could not fetch profile');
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
      await api.put('/students/profile', {
        ...form,
        cgpa: Number(form.cgpa),
        graduationYear: Number(form.graduationYear),
        skills: form.skills.split(',').map((s) => s.trim()).filter(Boolean)
      });
      setSuccess('Profile updated successfully');
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Update failed');
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="page">
      <div className="container">
        <div className="card" style={{ maxWidth: '900px', margin: '0 auto' }}>
          <h1>Student Profile</h1>
          <ErrorMessage message={error} />
          {success && <div className="badge badge-success" style={{ marginBottom: '1rem' }}>{success}</div>}
          <form onSubmit={handleSubmit}>
            <div className="grid grid-2">
              <div className="form-group"><label>Name</label><input value={form.name || ''} disabled /></div>
              <div className="form-group"><label>Email</label><input value={form.email || ''} disabled /></div>
              <div className="form-group"><label>Phone</label><input name="phone" value={form.phone} onChange={handleChange} /></div>
              <div className="form-group"><label>Department</label><input name="department" value={form.department} onChange={handleChange} /></div>
              <div className="form-group"><label>CGPA</label><input name="cgpa" type="number" value={form.cgpa} onChange={handleChange} /></div>
              <div className="form-group"><label>Graduation Year</label><input name="graduationYear" type="number" value={form.graduationYear} onChange={handleChange} /></div>
            </div>
            <div className="form-group"><label>Skills</label><input name="skills" value={form.skills} onChange={handleChange} placeholder="React, Node.js, MongoDB" /></div>
            <div className="form-group"><label>Resume</label><input name="resume" value={form.resume} onChange={handleChange} placeholder="Resume link or note" /></div>
            <button className="btn btn-primary" type="submit">Save Profile</button>
          </form>

          <div style={{ marginTop: '2rem' }}>
            <h2>Applied Jobs</h2>
            {applications.length === 0 ? (
              <p>No applications yet.</p>
            ) : (
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr><th>Job Title</th><th>Company Name</th><th>Location</th><th>Package</th><th>Job Type</th><th>Applied Date</th><th>Status</th></tr>
                  </thead>
                  <tbody>
                    {applications.map((app) => (
                      <tr key={app._id}>
                        <td>{app.jobId?.title || 'Job'}</td>
                        <td>{app.jobId?.companyId?.companyName || 'Company'}</td>
                        <td>{app.jobId?.location || 'N/A'}</td>
                        <td>{app.jobId?.package || 'N/A'}</td>
                        <td>{app.jobId?.jobType || 'N/A'}</td>
                        <td>{new Date(app.appliedAt).toLocaleDateString()}</td>
                        <td><span className="badge badge-info">{app.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentProfilePage;
