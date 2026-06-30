import { motion } from 'framer-motion';

function Contact() {
  return (
    <section id="contact" style={{
      padding: '6rem 2rem',
      background: 'var(--black)',
      overflow: 'hidden'
    }}>

      {/* Heading animation */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.7 }}
        style={{ textAlign: 'center', marginBottom: '3.5rem' }}
      >
        <p style={{
          fontSize: '0.68rem',
          letterSpacing: '5px',
          textTransform: 'uppercase',
          color: 'var(--gold)',
          marginBottom: '0.8rem'
        }}>Contact</p>

        <h2 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: '2.4rem',
          color: 'var(--white)',
          marginBottom: '1rem'
        }}>
          Book Your Look
        </h2>

        <div style={{
          width: '50px', height: '2px',
          background: 'var(--gold)',
          margin: '0 auto 1rem'
        }} />

        <p style={{
          color: 'var(--text-muted)',
          fontSize: '0.88rem',
          lineHeight: 1.8,
          maxWidth: '480px',
          margin: '0 auto'
        }}>
          Ready for a transformation? Reach out via WhatsApp
          or Instagram to check availability and book your slot.
        </p>
      </motion.div>

      <div style={{ maxWidth: '700px', margin: '0 auto', textAlign: 'center' }}>

        {/* Info cards with hover */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.7, delay: 0.2 }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1rem',
            marginBottom: '3rem'
          }}
        >
          {[
            { label: 'Phone', value: '+91 97465 14181', icon: '📞' },
            { label: 'Location', value: 'Calicut · Chennai · UAE · Malaysia', icon: '📍' },
            { label: 'Instagram', value: '@nizanmakeovers', icon: '📸' },
          ].map((card, i) => (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.15 }}
              whileHover={{
                y: -8,
                scale: 1.03,
                borderColor: 'rgba(201,168,76,0.8)',
                transition: { duration: 0.3 }
              }}
              style={{
                background: 'rgba(255,255,255,0.03)',
                backdropFilter: 'blur(10px)',
                WebkitBackdropFilter: 'blur(10px)',
                border: '1px solid rgba(201,168,76,0.2)',
                padding: '1.5rem 1rem',
                cursor: 'default',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              {/* Gold top line */}
              <div style={{
                position: 'absolute',
                top: 0, left: 0,
                width: '40px', height: '2px',
                background: 'var(--gold)'
              }} />

              {/* Icon floating */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: i * 0.3
                }}
                style={{
                  fontSize: '1.5rem',
                  marginBottom: '0.6rem'
                }}
              >
                {card.icon}
              </motion.div>

              <div style={{
                fontSize: '0.68rem',
                letterSpacing: '3px',
                textTransform: 'uppercase',
                color: 'var(--gold)',
                marginBottom: '0.5rem'
              }}>
                {card.label}
              </div>

              <div style={{
                fontSize: '0.82rem',
                color: '#ccc',
                lineHeight: 1.6
              }}>
                {card.value}
              </div>

              {/* Bottom gold line slides on hover */}
              <motion.div
                initial={{ width: 0 }}
                whileHover={{ width: '100%' }}
                transition={{ duration: 0.4 }}
                style={{
                  position: 'absolute',
                  bottom: 0, left: 0,
                  height: '2px',
                  background: 'var(--gold)'
                }}
              />

            </motion.div>
          ))}
        </motion.div>

        {/* WhatsApp button */}
        <motion.a
          href="https://wa.me/919746514181"
          target="_blank"
          rel="noreferrer"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6, delay: 0.5 }}
          whileHover={{
            scale: 1.05,
            boxShadow: '0 8px 25px rgba(37,211,102,0.3)',
            transition: { duration: 0.3 }
          }}
          whileTap={{ scale: 0.97 }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.6rem',
            background: '#25D366',
            color: 'white',
            padding: '1rem 2.5rem',
            fontSize: '0.82rem',
            letterSpacing: '2px',
            textTransform: 'uppercase',
            fontWeight: 700,
            marginBottom: '1.5rem',
            cursor: 'pointer'
          }}
        >
          💬 Book via WhatsApp
        </motion.a>

        {/* Instagram button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6, delay: 0.6 }}
          style={{ marginTop: '1rem' }}
        >
          <motion.a
            href="https://www.instagram.com/nizanmakeovers"
            target="_blank"
            rel="noreferrer"
            whileHover={{
              scale: 1.05,
              background: 'var(--gold)',
              color: 'var(--black)',
              boxShadow: '0 8px 25px rgba(201,168,76,0.3)',
              transition: { duration: 0.3 }
            }}
            whileTap={{ scale: 0.97 }}
            style={{
              display: 'inline-block',
              border: '1px solid rgba(201,168,76,0.5)',
              padding: '0.8rem 2rem',
              fontSize: '0.75rem',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              color: 'var(--gold)',
              cursor: 'pointer'
            }}
          >
            Follow on Instagram
          </motion.a>
        </motion.div>

      </div>
    </section>
  );
}

export default Contact;