import { Link } from 'react-router-dom';

const JobCard = ({ job }) => (
  <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem' }}>
      <div>
        <h3 style={{ margin: 0 }}>{job.title}</h3>
        <p className="small" style={{ margin: '0.2rem 0 0' }}>{job.companyId?.companyName || 'Company'}</p>
      </div>
      <span className="badge badge-info">{job.jobType}</span>
    </div>
    <p style={{ margin: 0 }}>{job.description?.slice(0, 120)}{job.description?.length > 120 ? '...' : ''}</p>
    <p className="small" style={{ margin: 0 }}>Location: {job.location}</p>
    <p className="small" style={{ margin: 0 }}>Package: {job.package}</p>
    <Link className="btn btn-primary" to={`/jobs/${job._id}`} style={{ textAlign: 'center', marginTop: '0.4rem' }}>
      View Details
    </Link>
  </div>
);

export default JobCard;
