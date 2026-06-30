import img1 from '../assets/images/bride1.jpeg';
import img2 from '../assets/images/bride2.jpeg';
import img3 from '../assets/images/bride3.jpeg';
import img4 from '../assets/images/bride4.jpeg';
import img5 from '../assets/images/bride5.jpeg';
import img6 from '../assets/images/bride6.jpeg';

const images = [img1,img2,img3,img4,img5,img6];

function Gallery() {
  return (
    <section id="gallery" style={{
      padding: '5rem 2rem',
      background: 'var(--dark)'
    }}>

      <h2 style={{
        fontFamily: "'Playfair Display', serif",
        fontSize: '2.6rem', textAlign: 'center',
        marginBottom: '1rem', color: 'var(--white)'
      }}>Gallery</h2>

      <div style={{
        width: '60px', height: '2px',
        background: 'var(--gold)', margin: '0 auto 3rem'
      }} />

      <div style={{
        maxWidth: '960px', margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '8px'
      }}>
        {images.map((src, i) => (
          <div key={i} style={{
            position: 'relative',
            overflow: 'hidden',
            aspectRatio: '1',
          }}
            onMouseEnter={e => {
              e.currentTarget.querySelector('.overlay').style.opacity = '1';
              e.currentTarget.querySelector('img').style.transform = 'scale(1.05)';
            }}
            onMouseLeave={e => {
              e.currentTarget.querySelector('.overlay').style.opacity = '0';
              e.currentTarget.querySelector('img').style.transform = 'scale(1)';
            }}
          >
            <img
              src={src}
              alt={`Gallery ${i + 1}`}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
                transition: 'transform 0.4s ease'
              }}
            />
            <div className="overlay" style={{
              position: 'absolute', inset: 0,
              background: 'rgba(201,168,76,0.75)',
              display: 'flex', alignItems: 'center',
              justifyContent: 'center',
              opacity: 0,
              transition: 'opacity 0.3s ease'
            }}>
              <span style={{
                fontSize: '0.72rem', letterSpacing: '3px',
                textTransform: 'uppercase', color: 'var(--black)',
                fontWeight: 700
              }}>View</span>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}

export default Gallery;