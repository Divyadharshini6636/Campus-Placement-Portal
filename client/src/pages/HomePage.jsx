import { Link } from 'react-router-dom';
import Footer from '../components/Footer';

const stats = [
  { label: 'Students Placed', value: '2,500+' },
  { label: 'Partner Companies', value: '150+' },
  { label: 'Placement Drives', value: '300+' }
];

const features = [
  'Smart job discovery',
  'Profile-based applications',
  'Recruiter management',
  'Real-time placement insights'
];

const companies = ['TechNova', 'Infosys', 'TCS', 'Wipro'];

const HomePage = () => (
  <>
    <section className="hero">
      <div className="container" style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '2rem', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '0.8rem' }}>Build your career with the right opportunities</h1>
          <p style={{ fontSize: '1.05rem', marginBottom: '1.2rem' }}>A modern placement portal for students, companies, and administrators to connect seamlessly.</p>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Link className="btn btn-primary" to="/register">Get Started</Link>
            <Link className="btn btn-secondary" to="/about" style={{ background: 'white', color: '#2563eb' }}>Learn More</Link>
          </div>
        </div>
        <div className="card" style={{ color: '#0f172a' }}>
          <h3>Why choose us?</h3>
          <ul>
            {features.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </div>
    </section>

    <section className="page">
      <div className="container">
        <div className="grid grid-3">
          {stats.map((stat) => (
            <div className="card" key={stat.label}>
              <h3 style={{ marginBottom: '0.2rem' }}>{stat.value}</h3>
              <p className="small" style={{ margin: 0 }}>{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-2 mt-2">
          <div className="card">
            <h2>Discover opportunities</h2>
            <p>Browse curated jobs, apply with your profile, and track every application from one dashboard.</p>
          </div>
          <div className="card">
            <h2>Trusted by top employers</h2>
            <div style={{ display: 'flex', gap: '0.7rem', flexWrap: 'wrap' }}>
              {companies.map((company) => (
                <span key={company} className="badge badge-info">{company}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
    <Footer />
  </>
);

export default HomePage;
