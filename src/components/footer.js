function Footer() {
  return (
    <footer style={{
      background: 'var(--dark)',
      borderTop: '1px solid rgba(201,168,76,0.15)',
      padding: '2rem',
      textAlign: 'center'
    }}>
      <div style={{
        fontFamily: "'Playfair Display', serif",
        fontSize: '1.1rem', letterSpacing: '4px',
        color: 'var(--gold)', textTransform: 'uppercase',
        marginBottom: '0.5rem'
      }}>
        Nizan Makeovers
      </div>
      <p style={{
        fontSize: '0.75rem', color: 'var(--text-muted)', letterSpacing: '1px'
      }}>
        © 2025 Feeniya Nizan · Celebrity MUAH & Educator · All rights reserved
      </p>
    </footer>
  );
}

export default Footer;