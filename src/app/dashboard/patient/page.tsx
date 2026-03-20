export default function PatientDashboard() {
  return (
    <div style={{ padding: '2rem 0' }} className="animate-fade-in-up">
      <h1 style={{ color: 'var(--color-primary)', marginBottom: '2rem' }}>My Appointments</h1>
      <div className="card glass">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', paddingBottom: '1rem', borderBottom: '1px solid var(--color-border)' }}>
          <div>
            <h3 style={{ color: 'var(--color-text)' }}>General Checkup</h3>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>Dr. Smith - General Dentistry</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <p style={{ fontWeight: 500, color: 'var(--color-primary)' }}>April 12, 2026</p>
            <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>10:00 AM</p>
          </div>
        </div>
        <button className="btn btn-primary">Book New Appointment</button>
      </div>
    </div>
  );
}
