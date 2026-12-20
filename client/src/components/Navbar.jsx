import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="navbar">
      <div className="container header-row">
        <Link to="/" style={{ fontSize: '1.2rem', fontWeight: 700 }}>
          Campus Placement Portal
        </Link>
        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/jobs">Jobs</Link>
          {!user && <Link to="/login">Login</Link>}
          {!user && <Link to="/register">Register</Link>}
          {user?.role === 'student' && <Link to="/student/dashboard">Student</Link>}
          {user?.role === 'company' && <Link to="/company/dashboard">Company</Link>}
          {user?.role === 'admin' && <Link to="/admin/dashboard">Admin</Link>}
          {user && <button className="btn btn-secondary" onClick={handleLogout}>Logout</button>}
        </nav>

    
      </div>
    </header>
  );
};

export default Navbar;
