import { motion } from 'framer-motion';

const services = [
  {
    icon: '💍',
    title: 'Bridal Makeup',
    desc: 'Flawless bridal looks for Hindu, Christian, and Muslim brides. Long-lasting, stunning, and timeless.'
  },
  {
    icon: '✨',
    title: 'Celebrity & Editorial',
    desc: 'High-fashion and celebrity makeup for shoots, events, and red carpet appearances.'
  },
  {
    icon: '💨',
    title: 'Advanced Airbrush',
    desc: 'Glass skin and airbrush techniques for a flawless, camera-ready finish that lasts all day.'
  },
  {
    icon: '💇',
    title: 'Hair Styling',
    desc: 'Elegant updos, bridal hair, and statement looks tailored to your outfit and occasion.'
  },
  {
    icon: '🎓',
    title: 'Masterclasses',
    desc: 'Professional makeup training in Calicut, Chennai, Malaysia, and UAE for aspiring artists.'
  },
  {
    icon: '🌍',
    title: 'Destination Bookings',
    desc: 'Available to travel internationally. Book for weddings and events across India and abroad.'
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15
    }
  }
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 60
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut'
    }
  }
};

const titleVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1, y: 0,
    transition: { duration: 0.7, ease: 'easeOut' }
  }
};

function Services() {
  return (
    <section id="services" style={{
      padding: '6rem 2rem',
      background: 'var(--black)',
      overflow: 'hidden'
    }}>

      {/* Section heading with animation */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.3 }}
        variants={titleVariants}
        style={{ textAlign: 'center', marginBottom: '3.5rem' }}
      >
        <p style={{
          fontSize: '0.68rem', letterSpacing: '5px',
          textTransform: 'uppercase', color: 'var(--gold)',
          marginBottom: '0.8rem'
        }}>
          What We Offer
        </p>

        <h2 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: '2.4rem', color: 'var(--white)',
          marginBottom: '1rem'
        }}>
          Our Services
        </h2>

        <div style={{
          width: '50px', height: '2px',
          background: 'var(--gold)', margin: '0 auto 1rem'
        }} />

        <p style={{
          color: 'var(--text-muted)', fontSize: '0.88rem',
          lineHeight: 1.8, maxWidth: '480px', margin: '0 auto'
        }}>
          From wedding day perfection to professional education,
          every service is crafted with care.
        </p>
      </motion.div>

      {/* Animated cards grid */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.1 }}
        variants={containerVariants}
        style={{
          maxWidth: '1000px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.5rem'
        }}
      >
        {services.map((s) => (
          <motion.div
            key={s.title}
            variants={cardVariants}
            whileHover={{
              y: -10,
              scale: 1.02,
              transition: { duration: 0.3 }
            }}
            style={{
              background: 'rgba(255,255,255,0.03)',
              backdropFilter: 'blur(10px)',
              WebkitBackdropFilter: 'blur(10px)',
              border: '1px solid rgba(201,168,76,0.2)',
              borderRadius: '4px',
              padding: '2rem 1.5rem',
              cursor: 'default',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            {/* Gold corner accent */}
            <div style={{
              position: 'absolute',
              top: 0, left: 0,
              width: '40px', height: '2px',
              background: 'var(--gold)'
            }} />

            {/* Icon */}
            <div style={{
              fontSize: '2.2rem',
              marginBottom: '1rem'
            }}>
              {s.icon}
            </div>

            {/* Title */}
            <h3 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: '1.1rem',
              color: 'var(--gold)',
              marginBottom: '0.6rem'
            }}>
              {s.title}
            </h3>

            {/* Description */}
            <p style={{
              fontSize: '0.82rem',
              color: 'var(--text-muted)',
              lineHeight: 1.8
            }}>
              {s.desc}
            </p>

            {/* Bottom gold line on hover */}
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

    </section>
  );
}

export default Services;