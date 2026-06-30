import { motion } from 'framer-motion';

function About() {
  return (
    <section id="about" style={{
      padding: '6rem 2rem',
      background: 'var(--dark)',
      overflow: 'hidden'
    }}>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.7 }}
        style={{ textAlign: 'center', marginBottom: '4rem' }}
      >
        <p style={{
          fontSize: '0.68rem', letterSpacing: '5px',
          textTransform: 'uppercase', color: 'var(--gold)',
          marginBottom: '0.8rem'
        }}>About</p>

        <h2 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: '2.4rem', color: 'var(--white)',
          marginBottom: '1rem'
        }}>
          The Artist Behind the Magic
        </h2>

        <div style={{
          width: '50px', height: '2px',
          background: 'var(--gold)', margin: '0 auto'
        }} />
      </motion.div>

      <div style={{
        maxWidth: '1000px', margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: '1fr 1.5fr',
        gap: '4rem', alignItems: 'center'
      }}>

        {/* LEFT - empty space, the floating image from Hero lands here visually */}
        <div style={{ minHeight: '480px' }}></div>

        {/* RIGHT - Text */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.9, ease: 'easeOut', delay: 0.2 }}
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6, delay: 0.3 }}
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: '1.8rem', color: 'var(--gold)',
              marginBottom: '1rem'
            }}
          >
            Feeniya Nizan
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6, delay: 0.4 }}
            style={{
              color: '#bbb', lineHeight: 1.9,
              fontSize: '0.95rem', marginBottom: '1rem'
            }}
          >
            A celebrated Makeup & Hair Artist (MUAH) with a passion for
            transforming beauty. With expertise spanning bridal, editorial,
            and celebrity makeup, Feeniya has built a name known for
            elegance and precision.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6, delay: 0.5 }}
            style={{
              color: '#bbb', lineHeight: 1.9,
              fontSize: '0.95rem', marginBottom: '1.5rem'
            }}
          >
            Based across India, UAE, and Malaysia, she brings an
            international eye to every look — blending traditional
            artistry with modern techniques.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6, delay: 0.6 }}
            style={{
              background: 'rgba(255,255,255,0.03)',
              backdropFilter: 'blur(10px)',
              WebkitBackdropFilter: 'blur(10px)',
              border: '1px solid rgba(201,168,76,0.25)',
              padding: '1.5rem', marginBottom: '2rem'
            }}
          >
            {[
              'Celebrity Makeup Artist',
              'Bridal Specialist — Hindu & Christian',
              'Advanced Airbrush & Glass Skin',
              'Makeup Educator & Trainer',
              'International Masterclasses',
              'Available in India · UAE · Malaysia'
            ].map((item, i) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false }}
                transition={{ duration: 0.4, delay: 0.6 + i * 0.1 }}
                style={{
                  display: 'flex', alignItems: 'center',
                  gap: '0.8rem', fontSize: '0.85rem',
                  color: '#ccc', marginBottom: '0.7rem'
                }}
              >
                <span style={{
                  width: '6px', height: '6px',
                  background: 'var(--gold)',
                  borderRadius: '50%', flexShrink: 0
                }} />
                {item}
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6, delay: 0.9 }}
            style={{ display: 'flex', gap: '2rem' }}
          >
            {[
              { num: '110K+', label: 'Followers' },
              { num: '1955+', label: 'Posts' },
              { num: '3+', label: 'Countries' }
            ].map((stat) => (
              <div key={stat.label} style={{ textAlign: 'center' }}>
                <div style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: '2rem', color: 'var(--gold)', fontWeight: 700
                }}>
                  {stat.num}
                </div>
                <div style={{
                  fontSize: '0.7rem', letterSpacing: '2px',
                  textTransform: 'uppercase', color: 'var(--text-muted)'
                }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default About;