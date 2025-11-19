import Link from 'next/link';

export default function Home() {
  return (
    <main
      style={{
        maxWidth: '700px',
        margin: '3rem auto',
        padding: '2rem',
        fontFamily: 'system-ui, sans-serif',
        backgroundColor: '#f9fafb',
        borderRadius: '10px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
        textAlign: 'center',
      }}
    >
      <h1
        style={{
          fontSize: '2.2rem',
          marginBottom: '1rem',
          color: '#1a202c',
        }}
      >
        🚀 Welcome to Next.js ISR Demo
      </h1>

      <p
        style={{
          fontSize: '1.1rem',
          color: '#4a5568',
          marginBottom: '2rem',
        }}
      >
        Explore how <strong>Incremental Static Regeneration</strong> keeps your pages fresh and fast.
      </p>

      <Link
        href="/students-isr"
        style={{
          display: 'inline-block',
          padding: '0.75rem 1.5rem',
          backgroundColor: '#2b6cb0',
          color: '#fff',
          borderRadius: '6px',
          textDecoration: 'none',
          fontWeight: '600',
          fontSize: '1rem',
          transition: 'background 0.2s ease',
        }}
        onMouseOver={(e) => (e.target.style.backgroundColor = '#2c5282')}
        onMouseOut={(e) => (e.target.style.backgroundColor = '#2b6cb0')}
      >
        🔄 Go to Students ISR Page
      </Link>
    </main>
  );
}
