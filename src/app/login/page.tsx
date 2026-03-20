export default function Login() {
  return (
    <div style={{ padding: '4rem 0', display: 'flex', justifyContent: 'center' }}>
      <div className="card glass animate-fade-in-up" style={{ width: '100%', maxWidth: '400px', textAlign: 'center' }}>
        <h2 style={{ color: 'var(--color-primary)', marginBottom: '1.5rem' }}>Login to Portal</h2>
        <form style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <input type="email" placeholder="Email Address" style={{ padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', outline: 'none' }} />
          <input type="password" placeholder="Password" style={{ padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', outline: 'none' }} />
          <button type="button" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>Sign In</button>
        </form>
      </div>
    </div>
  );
}
