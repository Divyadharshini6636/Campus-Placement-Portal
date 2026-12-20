import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axios';
import ErrorMessage from '../../components/ErrorMessage';

const AddJobPage = () => {
  const [form, setForm] = useState({
    title: '',
    description: '',
    requiredSkills: '',
    qualification: '',
    package: '',
    location: '',
    jobType: 'Full Time',
    lastDate: ''
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/jobs', {
        ...form,
        requiredSkills: form.requiredSkills.split(',').map((s) => s.trim()).filter(Boolean),
        lastDate: new Date(form.lastDate).toISOString()
      });
      navigate('/company/manage-jobs');
    } catch (err) {
      setError(err.response?.data?.message || 'Could not create job');
    }
  };

  return (
    <div className="page">
      <div className="container">
        <div className="card" style={{ maxWidth: '750px', margin: '0 auto' }}>
          <h1>Add Job</h1>
          <ErrorMessage message={error} />
          <form onSubmit={handleSubmit}>
            <div className="form-group"><label>Job Title</label><input name="title" value={form.title} onChange={handleChange} required /></div>
            <div className="form-group"><label>Description</label><textarea name="description" value={form.description} onChange={handleChange} rows="4" required /></div>
            <div className="form-group"><label>Skills</label><input name="requiredSkills" value={form.requiredSkills} onChange={handleChange} placeholder="React, Node.js" required /></div>
            <div className="form-group"><label>Qualification</label><input name="qualification" value={form.qualification} onChange={handleChange} required /></div>
            <div className="form-group"><label>Package</label><input name="package" value={form.package} onChange={handleChange} required /></div>
            <div className="form-group"><label>Location</label><input name="location" value={form.location} onChange={handleChange} required /></div>
            <div className="form-group"><label>Job Type</label><input name="jobType" value={form.jobType} onChange={handleChange} required /></div>
            <div className="form-group"><label>Last Date</label><input name="lastDate" type="date" value={form.lastDate} onChange={handleChange} required /></div>
            <button className="btn btn-primary" type="submit">Post Job</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddJobPage;
