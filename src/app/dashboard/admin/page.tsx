export default function AdminDashboard() {
  return (
    <div style={{ padding: '2rem 0' }} className="animate-fade-in-up">
      <h1 style={{ color: 'var(--color-primary)', marginBottom: '2rem' }}>Dentist Schedule</h1>
      <div className="card glass">
        <h3 style={{ marginBottom: '1rem', color: 'var(--color-secondary)' }}>Today's Appointments</h3>
        <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid var(--color-border)' }}>
              <th style={{ padding: '0.5rem 0' }}>Time</th>
              <th>Patient</th>
              <th>Procedure</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
              <td style={{ padding: '0.75rem 0' }}>10:00 AM</td>
              <td>John Doe</td>
              <td>General Checkup</td>
              <td><span style={{ color: 'var(--color-accent)', fontWeight: 500 }}>Confirmed</span></td>
            </tr>
            <tr>
              <td style={{ padding: '0.75rem 0' }}>11:30 AM</td>
              <td>Jane Smith</td>
              <td>Teeth Whitening</td>
              <td><span style={{ color: 'var(--color-text-muted)' }}>Pending</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
