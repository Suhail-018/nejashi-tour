export default function NotFound() {
  return (
    <html>
      <body>
        <div style={{
          height: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          backgroundColor: '#f9fafb',
          color: '#1f2937',
          fontFamily: 'sans-serif'
        }}>
          <h1 style={{ fontSize: '3rem', fontWeight: 'bold', marginBottom: '1rem' }}>404 - Page Not Found</h1>
          <p style={{ fontSize: '1.25rem', marginBottom: '2rem', maxWidth: '600px' }}>
            The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
          </p>
          <a href="/" style={{
            backgroundColor: '#00A991',
            color: 'white',
            padding: '1rem 2rem',
            borderRadius: '0.75rem',
            fontWeight: 'bold',
            textDecoration: 'none',
            transition: 'background-color 0.3s ease'
          }}>
            Return Home
          </a>
        </div>
      </body>
    </html>
  );
}