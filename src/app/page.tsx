import Link from 'next/link';

export default function Home() {
  return (
    <div style={{ padding: '4rem 0', textAlign: 'center' }}>
      <div className="card glass" style={{ maxWidth: '800px', margin: '0 auto', padding: '4rem 2rem' }}>
        <h1 style={{ fontSize: '3rem', color: 'var(--color-primary)', marginBottom: '1rem', fontWeight: 700 }}>
          Welcome to DentalCare Clinics
        </h1>
        <p style={{ fontSize: '1.25rem', color: 'var(--color-text-muted)', marginBottom: '2rem' }}>
          Experience premium dental care with our seamless and modern booking system.
        </p>
        
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '2rem' }}>
          <Link href="/login" className="btn btn-primary">
            Book Appointment
          </Link>
          <Link href="/login" className="btn btn-secondary">
            Dentist Portal
          </Link>
        </div>
      </div>
      
      <div style={{ marginTop: '4rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
        <div className="card glass" style={{ textAlign: 'left' }}>
          <h3 style={{ color: 'var(--color-secondary)', marginBottom: '0.5rem', fontSize: '1.25rem' }}>Modern Facilities</h3>
          <p style={{ color: 'var(--color-text-muted)' }}>We use the latest technology to ensure your absolute comfort and safety.</p>
        </div>
        <div className="card glass" style={{ textAlign: 'left' }}>
          <h3 style={{ color: 'var(--color-secondary)', marginBottom: '0.5rem', fontSize: '1.25rem' }}>Expert Specialists</h3>
          <p style={{ color: 'var(--color-text-muted)' }}>Our team of highly trained dentists are ready to give you the perfect smile.</p>
        </div>
        <div className="card glass" style={{ textAlign: 'left' }}>
          <h3 style={{ color: 'var(--color-secondary)', marginBottom: '0.5rem', fontSize: '1.25rem' }}>Easy Booking</h3>
          <p style={{ color: 'var(--color-text-muted)' }}>Schedule, modify, and keep track of your appointments through our modern portal.</p>
        </div>
      </div>
    </div>
  );
}
