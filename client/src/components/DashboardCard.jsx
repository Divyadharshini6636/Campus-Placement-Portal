const DashboardCard = ({ title, value, subtitle }) => (
  <div className="card">
    <h3 style={{ margin: '0 0 0.3rem' }}>{title}</h3>
    <div style={{ fontSize: '1.6rem', fontWeight: 700 }}>{value}</div>
    <p className="small" style={{ marginBottom: 0 }}>{subtitle}</p>
  </div>
);

export default DashboardCard;
