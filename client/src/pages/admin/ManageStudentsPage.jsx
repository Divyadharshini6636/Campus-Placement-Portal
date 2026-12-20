import { useEffect, useState } from 'react';
import api from '../../api/axios';
import ErrorMessage from '../../components/ErrorMessage';
import LoadingSpinner from '../../components/LoadingSpinner';

const ManageStudentsPage = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get('/admin/students');
        setStudents(res.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Could not load students');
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
        <h1>Manage Students</h1>
        <ErrorMessage message={error} />
        <div className="table-wrap">
          <table>
            <thead><tr><th>Name</th><th>Email</th><th>Department</th></tr></thead>
            <tbody>
              {students.map((student) => (
                <tr key={student._id}><td>{student.name}</td><td>{student.email}</td><td>{student.profile?.department || 'N/A'}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ManageStudentsPage;
