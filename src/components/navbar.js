import { useState, useEffect } from 'react';

function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      zIndex: 100,
      padding: '1.2rem 2.5rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      background: scrolled ? 'rgba(10,10,10,0.98)' : 'rgba(10,10,10,0.85)',
      borderBottom: '1px solid rgba(201,168,76,0.2)',
      backdropFilter: 'blur(8px)',
      transition: 'background 0.3s'
    }}>

      <div style={{
        fontFamily: "'Playfair Display', serif",
        fontSize: '1.3rem',
        letterSpacing: '3px',
        color: 'var(--gold)',
        textTransform: 'uppercase'
      }}>
        Nizan Makeovers
      </div>

      <ul style={{
        display: 'flex',
        gap: '2rem',
        listStyle: 'none'
      }}>
        {['about', 'services', 'gallery', 'contact'].map((item) => (
          <li key={item}>
            <a href={`#${item}`} style={{
              fontSize: '0.78rem',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              color: 'var(--text-muted)',
              transition: 'color 0.3s'
            }}
              onMouseEnter={e => e.target.style.color = 'var(--gold)'}
              onMouseLeave={e => e.target.style.color = 'var(--text-muted)'}
            >
              {item}
            </a>
          </li>
        ))}
      </ul>

    </nav>
  );
}

export default Navbar;