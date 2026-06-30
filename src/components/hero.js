import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import feeniya from '../assets/images/feeniya.jpeg';
import brideBg from '../assets/images/bride3.jpeg';

gsap.registerPlugin(ScrollTrigger);

function Hero() {
  const imageRef = useRef(null);

  useEffect(() => {
    const img = imageRef.current;

    gsap.to(img, {
      left: '12%',
      top: '920px',
      width: '380px',
      height: '480px',
      ease: 'none',
      scrollTrigger: {
        trigger: '#home',
        start: 'top top',
        endTrigger: '#about',
        end: 'top center',
        scrub: 2.5,
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <>
      {/* HERO SECTION */}
      <section id="home" style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        padding: '6rem 3rem 3rem'
      }}>

        {/* Full screen bride background */}
        <div style={{
          position: 'absolute',
          inset: 0,
          zIndex: 0
        }}>
          <img
            src={brideBg}
            alt="Bridal Makeup"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: ' 35% top ',
              display: 'block',
              transform: 'translateX(-8%)'
            }}
          />
          {/* Dark overlay so text stays readable */}
          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(135deg, rgba(10,10,10,0.85) 0%, rgba(26,18,8,0.75) 50%, rgba(10,10,10,0.9) 100%)'
          }} />
        </div>

        {/* Gold glow overlay */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse at center, rgba(201,168,76,0.08) 0%, transparent 70%)',
          zIndex: 1
        }} />

        {/* Two column layout */}
        <div style={{
          position: 'relative', zIndex: 2,
          maxWidth: '1100px', width: '100%',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '4rem',
          alignItems: 'center'
        }}>

          {/* LEFT - Text */}
          <div>
            <p style={{
              fontSize: '0.65rem', letterSpacing: '5px',
              textTransform: 'uppercase', color: 'var(--gold)',
              marginBottom: '1rem'
            }}>
              Celebrity Makeup Artist & Educator
            </p>

            <h1 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: '3.5rem', fontWeight: 700,
              lineHeight: 1.1, marginBottom: '1rem',
              color: 'var(--white)'
            }}>
              Feeniya{' '}
              <span style={{ color: 'var(--gold)', fontStyle: 'italic' }}>
                Nizan
              </span>
            </h1>

            <div style={{
              width: '50px', height: '1.5px',
              background: 'var(--gold)', marginBottom: '1.2rem'
            }} />

            <p style={{
              fontSize: '0.72rem', letterSpacing: '3px',
              textTransform: 'uppercase', color: 'var(--text-muted)',
              marginBottom: '0.6rem'
            }}>
              MUAH · Bridal · Editorial · Masterclasses
            </p>

            <p style={{
              fontSize: '0.75rem', color: 'var(--gold)',
              letterSpacing: '2px', marginBottom: '2rem'
            }}>
              📍 Calicut · Chennai · UAE · Malaysia
            </p>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
              <a href="#contact" style={{
                background: 'var(--gold)', color: 'var(--black)',
                padding: '0.85rem 2.2rem', fontSize: '0.72rem',
                letterSpacing: '2px', textTransform: 'uppercase',
                fontWeight: 700, display: 'inline-block'
              }}>
                Book Now
              </a>

              <a href="#gallery" style={{
                background: 'transparent', color: 'var(--gold)',
                padding: '0.85rem 2.2rem', fontSize: '0.72rem',
                letterSpacing: '2px', textTransform: 'uppercase',
                fontWeight: 700, border: '1px solid var(--gold)',
                display: 'inline-block'
              }}>
                View Work
              </a>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
              <div style={{
                width: '30px', height: '30px',
                border: '1px solid rgba(201,168,76,0.5)',
                borderRadius: '50%',
                display: 'flex', alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--gold)', fontSize: '0.9rem'
              }}>
                ↓
              </div>
              <span style={{
                fontSize: '0.6rem', letterSpacing: '2px',
                textTransform: 'uppercase', color: 'var(--text-muted)'
              }}>
                Scroll to explore
              </span>
            </div>
          </div>

          {/* RIGHT - empty placeholder, real image floats separately below */}
          <div></div>

        </div>
      </section>

      {/* Floating portrait that travels from Hero to About */}
      <div
        ref={imageRef}
        style={{
          position: 'absolute',
          top: '20%',
          left: '58%',
          width: '380px',
          height: '480px',
          zIndex: 50,
          border: '2px solid rgba(201,168,76,0.5)'
        }}
      >
        <img
          src={feeniya}
          alt="Feeniya Nizan"
          style={{
            width: '100%', height: '100%',
            objectFit: 'cover', objectPosition: 'top',
            display: 'block'
          }}
        />
        <div style={{
          position: 'absolute',
          bottom: '-1rem', left: '50%',
          transform: 'translateX(-50%)',
          background: 'var(--gold)', color: 'var(--black)',
          padding: '0.5rem 1.5rem',
          fontSize: '0.65rem', letterSpacing: '3px',
          textTransform: 'uppercase', fontWeight: 700,
          whiteSpace: 'nowrap'
        }}>
          Celebrity MUAH
        </div>
      </div>
    </>
  );
}

export default Hero;