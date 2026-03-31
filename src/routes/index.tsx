import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useRef, useState } from 'react'

export const Route = createFileRoute('/')({
  component: AureumHome,
})

// ── Scroll animation hook ──────────────────────────────────────────────────
function useScrollAnimation() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1 }
    )
    document.querySelectorAll('.fade-in').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

// ── Reservation form encode helper ────────────────────────────────────────
function encode(data: Record<string, string>) {
  return Object.entries(data)
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
    .join('&')
}

// ── DATA ──────────────────────────────────────────────────────────────────
const menuCategories = [
  {
    name: 'Amuse-Bouche',
    items: [
      { name: 'Caviar Blini', desc: 'Oscietra caviar, crème fraîche, chive oil', price: '48' },
      { name: 'Foie Gras Torchon', desc: 'Sauternes gelée, brioche, micro herbs', price: '62' },
      { name: 'Truffle Velouté', desc: 'Black truffle, Jerusalem artichoke, gold leaf', price: '55' },
    ],
  },
  {
    name: 'Mains',
    items: [
      { name: 'Wagyu A5 Tenderloin', desc: 'Japanese wagyu, bone marrow jus, pommes soufflées', price: '185' },
      { name: 'Dover Sole Meunière', desc: 'Wild-caught sole, brown butter, capers, lemon', price: '145' },
      { name: 'Roasted Pigeon', desc: 'Anjou pigeon, black garlic purée, cherry jus', price: '120' },
      { name: 'Lobster Thermidor', desc: 'Brittany lobster, cognac cream, gruyère gratin', price: '165' },
    ],
  },
  {
    name: 'Desserts',
    items: [
      { name: 'Valrhona Chocolate Sphere', desc: 'Warm caramel, praline feuilletine, vanilla ice cream', price: '42' },
      { name: 'Soufflé Grand Marnier', desc: 'Classic French soufflé, Cointreau crème anglaise', price: '38' },
      { name: 'Mille-Feuille', desc: 'Vanilla bean pastry cream, caramelised puff, raspberry coulis', price: '36' },
    ],
  },
]

const signatureDishes = [
  {
    name: 'The Golden Egg',
    desc: 'A theatrical presentation of Oscietra caviar, smoked egg yolk, and champagne foam',
    img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80',
  },
  {
    name: 'Truffle Risotto',
    desc: 'Aged Acquerello rice, 24-month Parmigiano, shaved black Périgord truffle',
    img: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=600&q=80',
  },
  {
    name: 'Sakura Wagyu',
    desc: 'A5 Miyazaki beef, sakura miso, compressed daikon, yuzu kosho',
    img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80',
  },
  {
    name: 'Champagne Lobster',
    desc: 'Brittany blue lobster poached in vintage Krug, fennel beurre blanc, golden caviar',
    img: 'https://images.unsplash.com/photo-1559847844-5315695dadae?w=600&q=80',
  },
  {
    name: 'Chocolate Tempest',
    desc: 'Valrhona Guanaja mousse, passion fruit curd, cocoa tuile, edible gold',
    img: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600&q=80',
  },
  {
    name: 'Garden of Eden',
    desc: 'Seasonal vegetables from our estate garden, truffle soil, herb emulsion',
    img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80',
  },
]

const gallery = [
  'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80',
  'https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=600&q=80',
  'https://images.unsplash.com/photo-1550966871-3ed3cbe818b5?w=600&q=80',
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&q=80',
  'https://images.unsplash.com/photo-1537047902294-62a40c20a6ae?w=600&q=80',
  'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=600&q=80',
]

const testimonials = [
  {
    quote: 'An extraordinary journey through flavour and artistry. Aureum redefines what it means to dine at the highest level.',
    author: 'Emma Richardson',
    title: 'Food Critic, The Times',
  },
  {
    quote: 'Every dish tells a story. The wagyu was transcendent — I have not stopped thinking about it since.',
    author: 'Jacques Moreau',
    title: 'Michelin Inspector',
  },
  {
    quote: 'The attention to detail is unmatched. From the amuse-bouche to the mignardises, perfection in every bite.',
    author: 'Sophia Chen',
    title: 'Bon Appétit',
  },
]

// ── COMPONENTS ───────────────────────────────────────────────────────────

function Navbar({ theme, toggleTheme }: { theme: string; toggleTheme: () => void }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = ['About', 'Menu', 'Signatures', 'Gallery', 'Reservations', 'Contact']

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        transition: 'all 0.4s ease',
        background: scrolled ? 'var(--glass-bg)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--glass-border)' : 'none',
      }}
    >
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '80px' }}>
        {/* Logo */}
        <a href="#" style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
          <span style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.8rem', fontWeight: 700, color: 'var(--gold)', letterSpacing: '0.05em' }}>AUREUM</span>
          <span style={{ fontSize: '0.6rem', letterSpacing: '0.3em', color: 'var(--text-secondary)', textTransform: 'uppercase', marginTop: '2px' }}>Fine Dining</span>
        </a>

        {/* Desktop links */}
        <ul style={{ display: 'flex', gap: '2rem', listStyle: 'none', alignItems: 'center' }} className="hidden md:flex">
          {links.map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                style={{
                  textDecoration: 'none',
                  color: 'var(--text-secondary)',
                  fontSize: '0.8rem',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  transition: 'color 0.3s',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--gold)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            style={{
              background: 'none',
              border: '1px solid var(--gold)',
              borderRadius: '50%',
              width: '36px',
              height: '36px',
              cursor: 'pointer',
              color: 'var(--gold)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1rem',
              transition: 'all 0.3s',
            }}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? '☀' : '🌙'}
          </button>

          {/* Reserve button */}
          <a
            href="#reservations"
            style={{
              background: 'linear-gradient(135deg, var(--gold), var(--gold-dark))',
              color: '#0a0a0a',
              padding: '0.5rem 1.4rem',
              borderRadius: '2px',
              textDecoration: 'none',
              fontSize: '0.75rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              fontWeight: 600,
              transition: 'opacity 0.3s',
            }}
            className="hidden md:inline-block"
          >
            Reserve
          </a>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--gold)', fontSize: '1.5rem', padding: '4px' }}
            className="md:hidden"
            aria-label="Menu"
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{ background: 'var(--bg-dark-2)', borderTop: '1px solid var(--glass-border)', padding: '1rem 2rem 1.5rem' }} className="md:hidden">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              style={{ display: 'block', padding: '0.6rem 0', color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '0.85rem', letterSpacing: '0.1em', textTransform: 'uppercase', borderBottom: '1px solid var(--border-color)' }}
            >
              {link}
            </a>
          ))}
        </div>
      )}
    </nav>
  )
}

function Hero() {
  return (
    <section
      id="hero"
      style={{ position: 'relative', height: '100vh', minHeight: '600px', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}
    >
      {/* Video background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.35 }}
        poster="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80"
      >
        <source src="https://player.vimeo.com/external/368484050.sd.mp4?s=f2f0e0c0b0f0e0d0c0b0a0&profile_id=164" type="video/mp4" />
        {/* Fallback: poster image is shown if video fails */}
      </video>

      {/* Fallback full-bleed image if video doesn't load */}
      <div
        style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'url(https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.3,
          zIndex: -1,
        }}
      />

      {/* Gradient overlay */}
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(10,10,10,0.4) 0%, rgba(10,10,10,0.1) 50%, rgba(10,10,10,0.8) 100%)' }} />

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', padding: '0 2rem', maxWidth: '900px' }}>
        <p style={{ color: 'var(--gold)', fontSize: '0.75rem', letterSpacing: '0.4em', textTransform: 'uppercase', marginBottom: '1.5rem' }}>
          ✦ Michelin Three Stars ✦
        </p>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(3.5rem, 10vw, 8rem)', fontWeight: 700, lineHeight: 1, marginBottom: '1.5rem', color: 'var(--text-primary)' }}>
          AUREUM
        </h1>
        <div className="gold-divider" style={{ marginBottom: '2rem' }} />
        <p style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontSize: 'clamp(1rem, 2.5vw, 1.4rem)', color: 'var(--text-secondary)', marginBottom: '3rem', lineHeight: 1.7 }}>
          Where culinary artistry meets the poetry of flavour
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a
            href="#reservations"
            style={{
              background: 'linear-gradient(135deg, var(--gold), var(--gold-dark))',
              color: '#0a0a0a',
              padding: '0.9rem 2.5rem',
              textDecoration: 'none',
              fontSize: '0.8rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              fontWeight: 600,
              transition: 'transform 0.3s, box-shadow 0.3s',
              borderRadius: '2px',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 25px rgba(212,175,55,0.4)' }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none' }}
          >
            Reserve a Table
          </a>
          <a
            href="#menu"
            style={{
              border: '1px solid var(--gold)',
              color: 'var(--gold)',
              padding: '0.9rem 2.5rem',
              textDecoration: 'none',
              fontSize: '0.8rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              fontWeight: 500,
              transition: 'background 0.3s',
              borderRadius: '2px',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(212,175,55,0.1)')}
            onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
          >
            View Menu
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', textAlign: 'center', animation: 'bounce 2s infinite' }}>
        <style>{`@keyframes bounce { 0%,100%{transform:translateX(-50%) translateY(0)} 50%{transform:translateX(-50%) translateY(8px)} }`}</style>
        <div style={{ width: '1px', height: '50px', background: 'linear-gradient(to bottom, var(--gold), transparent)', margin: '0 auto' }} />
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" style={{ padding: '8rem 2rem', background: 'var(--bg-dark-2)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '5rem', alignItems: 'center' }}>
        <div className="fade-in" style={{ position: 'relative' }}>
          <img
            src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?w=700&q=80"
            alt="Chef at Aureum"
            style={{ width: '100%', height: '600px', objectFit: 'cover', display: 'block' }}
          />
          <div style={{ position: 'absolute', bottom: '-2rem', right: '-2rem', background: 'var(--bg-dark)', border: '1px solid var(--gold)', padding: '2rem', textAlign: 'center', minWidth: '160px' }}>
            <p style={{ fontFamily: "'Playfair Display', serif", fontSize: '3rem', color: 'var(--gold)', lineHeight: 1 }}>3</p>
            <p style={{ fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--text-secondary)', marginTop: '0.3rem' }}>Michelin Stars</p>
          </div>
        </div>

        <div className="fade-in">
          <p style={{ color: 'var(--gold)', fontSize: '0.75rem', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '1rem' }}>Our Story</p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem, 4vw, 3rem)', lineHeight: 1.2, marginBottom: '1.5rem', color: 'var(--text-primary)' }}>
            A Symphony of<br /><em>Flavour & Craft</em>
          </h2>
          <div className="gold-divider" style={{ margin: '0 0 2rem 0' }} />
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.9, marginBottom: '1.5rem', fontSize: '0.95rem' }}>
            Founded in 2008 by Executive Chef Étienne Beaumont, Aureum was born from a singular vision: to create a dining experience that transcends nourishment and becomes art. Nestled in the heart of the city, our intimate dining room seats just 32 guests.
          </p>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.9, marginBottom: '2.5rem', fontSize: '0.95rem' }}>
            Each menu is a seasonal narrative, sourced from our own estate garden and the finest artisan producers across France, Japan, and the British Isles. We believe a meal should tell a story — from the first amuse-bouche to the final mignardise.
          </p>
          <div style={{ display: 'flex', gap: '3rem' }}>
            {[['2008', 'Est.'], ['32', 'Covers'], ['12', 'Courses']].map(([num, label]) => (
              <div key={label}>
                <p style={{ fontFamily: "'Playfair Display', serif", fontSize: '2rem', color: 'var(--gold)' }}>{num}</p>
                <p style={{ fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Menu() {
  const [activeCategory, setActiveCategory] = useState(0)

  return (
    <section id="menu" style={{ padding: '8rem 2rem', background: 'var(--bg-dark)' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <div className="fade-in" style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <p style={{ color: 'var(--gold)', fontSize: '0.75rem', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '1rem' }}>À La Carte</p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '1rem', color: 'var(--text-primary)' }}>
            The Menu
          </h2>
          <div className="gold-divider" style={{ marginBottom: '1.5rem' }} />
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', maxWidth: '500px', margin: '0 auto' }}>
            All prices in GBP. Tasting menu available at £285 per person. Wine pairing from £180.
          </p>
        </div>

        {/* Category tabs */}
        <div className="fade-in" style={{ display: 'flex', justifyContent: 'center', gap: '0', marginBottom: '3rem', borderBottom: '1px solid var(--border-color)' }}>
          {menuCategories.map((cat, i) => (
            <button
              key={cat.name}
              onClick={() => setActiveCategory(i)}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '0.8rem 2rem',
                fontSize: '0.8rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: activeCategory === i ? 'var(--gold)' : 'var(--text-secondary)',
                borderBottom: activeCategory === i ? '2px solid var(--gold)' : '2px solid transparent',
                marginBottom: '-1px',
                transition: 'all 0.3s',
                fontFamily: "'Poppins', sans-serif",
              }}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Menu items */}
        <div className="fade-in">
          {menuCategories[activeCategory].items.map((item, i) => (
            <div
              key={item.name}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                padding: '2rem 0',
                borderBottom: i < menuCategories[activeCategory].items.length - 1 ? '1px solid var(--border-color)' : 'none',
                gap: '2rem',
              }}
            >
              <div style={{ flex: 1 }}>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.2rem', color: 'var(--text-primary)', marginBottom: '0.4rem' }}>{item.name}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: 1.6, fontStyle: 'italic' }}>{item.desc}</p>
              </div>
              <div style={{ flexShrink: 0, textAlign: 'right' }}>
                <span style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.1rem', color: 'var(--gold)' }}>£{item.price}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function SignatureDishes() {
  return (
    <section id="signatures" style={{ padding: '8rem 2rem', background: 'var(--bg-dark-2)' }}>
      <div style={{ maxWidth: '1300px', margin: '0 auto' }}>
        <div className="fade-in" style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <p style={{ color: 'var(--gold)', fontSize: '0.75rem', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '1rem' }}>Chef's Creations</p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '1rem', color: 'var(--text-primary)' }}>
            Signature Dishes
          </h2>
          <div className="gold-divider" />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
          {signatureDishes.map((dish) => (
            <div
              key={dish.name}
              className="fade-in"
              style={{ position: 'relative', overflow: 'hidden', cursor: 'pointer' }}
              onMouseEnter={(e) => {
                const overlay = e.currentTarget.querySelector('.dish-overlay') as HTMLElement
                if (overlay) overlay.style.opacity = '1'
              }}
              onMouseLeave={(e) => {
                const overlay = e.currentTarget.querySelector('.dish-overlay') as HTMLElement
                if (overlay) overlay.style.opacity = '0'
              }}
            >
              <img
                src={dish.img}
                alt={dish.name}
                style={{ width: '100%', height: '320px', objectFit: 'cover', display: 'block', transition: 'transform 0.6s ease' }}
              />
              <div
                className="dish-overlay"
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(10,10,10,0.95) 0%, rgba(10,10,10,0.5) 60%, transparent 100%)',
                  opacity: 0,
                  transition: 'opacity 0.4s ease',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-end',
                  padding: '1.5rem',
                }}
              >
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.2rem', color: 'var(--gold)', marginBottom: '0.5rem' }}>{dish.name}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', lineHeight: 1.6, fontStyle: 'italic' }}>{dish.desc}</p>
              </div>
              {/* Always-visible name at bottom */}
              <div style={{ padding: '1rem 1.2rem', background: 'var(--bg-dark-3)' }}>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1rem', color: 'var(--text-primary)' }}>{dish.name}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Gallery() {
  return (
    <section id="gallery" style={{ padding: '8rem 2rem', background: 'var(--bg-dark)' }}>
      <div style={{ maxWidth: '1300px', margin: '0 auto' }}>
        <div className="fade-in" style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <p style={{ color: 'var(--gold)', fontSize: '0.75rem', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '1rem' }}>Visual Journey</p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '1rem', color: 'var(--text-primary)' }}>
            Gallery
          </h2>
          <div className="gold-divider" />
        </div>

        <div
          className="fade-in"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gridTemplateRows: 'repeat(2, 280px)',
            gap: '0.8rem',
          }}
        >
          {gallery.map((src, i) => (
            <div
              key={i}
              style={{
                overflow: 'hidden',
                gridColumn: i === 0 ? 'span 2' : undefined,
              }}
            >
              <img
                src={src}
                alt={`Gallery ${i + 1}`}
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.6s ease' }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
                onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Reservations() {
  const [fields, setFields] = useState({ name: '', email: '', phone: '', date: '', time: '', guests: '2', notes: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setFields({ ...fields, [e.target.name]: e.target.value })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await fetch('/reservation-form.html', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: encode({ 'form-name': 'reservation', ...fields }),
    })
    setLoading(false)
    setSubmitted(true)
  }

  const inputStyle: React.CSSProperties = {
    width: '100%',
    background: 'var(--glass-bg)',
    border: '1px solid var(--border-color)',
    color: 'var(--text-primary)',
    padding: '0.9rem 1.2rem',
    fontSize: '0.9rem',
    fontFamily: "'Poppins', sans-serif",
    outline: 'none',
    transition: 'border-color 0.3s',
    borderRadius: '2px',
  }

  return (
    <section id="reservations" style={{ padding: '8rem 2rem', background: 'var(--bg-dark-2)' }}>
      <div style={{ maxWidth: '700px', margin: '0 auto' }}>
        <div className="fade-in" style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <p style={{ color: 'var(--gold)', fontSize: '0.75rem', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '1rem' }}>Join Us</p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '1rem', color: 'var(--text-primary)' }}>
            Reserve a Table
          </h2>
          <div className="gold-divider" style={{ marginBottom: '1.5rem' }} />
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Reservations are recommended at least two weeks in advance. For special occasions, please contact us directly.
          </p>
        </div>

        {submitted ? (
          <div className="fade-in glass" style={{ textAlign: 'center', padding: '4rem 2rem', border: '1px solid var(--gold)' }}>
            <p style={{ color: 'var(--gold)', fontSize: '2rem', marginBottom: '1rem' }}>✦</p>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.6rem', color: 'var(--text-primary)', marginBottom: '1rem' }}>Reservation Received</h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
              Thank you for your enquiry. A member of our team will confirm your reservation within 24 hours.
            </p>
          </div>
        ) : (
          <form className="fade-in" onSubmit={handleSubmit}>
            <input type="hidden" name="form-name" value="reservation" />
            <input type="hidden" name="bot-field" />

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Full Name *</label>
                <input type="text" name="name" required value={fields.name} onChange={handleChange} style={inputStyle} placeholder="Your name" onFocus={(e) => (e.target.style.borderColor = 'var(--gold)')} onBlur={(e) => (e.target.style.borderColor = 'var(--border-color)')} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Email *</label>
                <input type="email" name="email" required value={fields.email} onChange={handleChange} style={inputStyle} placeholder="your@email.com" onFocus={(e) => (e.target.style.borderColor = 'var(--gold)')} onBlur={(e) => (e.target.style.borderColor = 'var(--border-color)')} />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Phone</label>
                <input type="tel" name="phone" value={fields.phone} onChange={handleChange} style={inputStyle} placeholder="+44 ..." onFocus={(e) => (e.target.style.borderColor = 'var(--gold)')} onBlur={(e) => (e.target.style.borderColor = 'var(--border-color)')} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Guests *</label>
                <select name="guests" required value={fields.guests} onChange={handleChange} style={inputStyle}>
                  {[1,2,3,4,5,6,7,8].map(n => <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>)}
                </select>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Date *</label>
                <input type="date" name="date" required value={fields.date} onChange={handleChange} style={inputStyle} onFocus={(e) => (e.target.style.borderColor = 'var(--gold)')} onBlur={(e) => (e.target.style.borderColor = 'var(--border-color)')} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Preferred Time *</label>
                <select name="time" required value={fields.time} onChange={handleChange} style={inputStyle}>
                  <option value="">Select a time</option>
                  {['18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30'].map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
            </div>

            <div style={{ marginBottom: '2rem' }}>
              <label style={{ display: 'block', fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Special Requests</label>
              <textarea name="notes" value={fields.notes} onChange={handleChange} rows={4} style={{ ...inputStyle, resize: 'vertical' }} placeholder="Dietary requirements, allergies, special occasions..." onFocus={(e) => (e.target.style.borderColor = 'var(--gold)')} onBlur={(e) => (e.target.style.borderColor = 'var(--border-color)')} />
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%',
                background: loading ? 'var(--bg-dark-3)' : 'linear-gradient(135deg, var(--gold), var(--gold-dark))',
                color: loading ? 'var(--text-secondary)' : '#0a0a0a',
                border: 'none',
                padding: '1.1rem',
                fontSize: '0.8rem',
                letterSpacing: '0.25em',
                textTransform: 'uppercase',
                fontWeight: 600,
                cursor: loading ? 'not-allowed' : 'pointer',
                fontFamily: "'Poppins', sans-serif",
                transition: 'all 0.3s',
                borderRadius: '2px',
              }}
            >
              {loading ? 'Sending...' : 'Request Reservation'}
            </button>
          </form>
        )}
      </div>
    </section>
  )
}

function Testimonials() {
  return (
    <section style={{ padding: '8rem 2rem', background: 'var(--bg-dark)', position: 'relative', overflow: 'hidden' }}>
      {/* Decorative */}
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', fontSize: '20rem', fontFamily: "'Playfair Display', serif", color: 'rgba(212,175,55,0.02)', pointerEvents: 'none', userSelect: 'none', whiteSpace: 'nowrap' }}>
        AUREUM
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative' }}>
        <div className="fade-in" style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <p style={{ color: 'var(--gold)', fontSize: '0.75rem', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '1rem' }}>Press & Critics</p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '1rem', color: 'var(--text-primary)' }}>
            What They Say
          </h2>
          <div className="gold-divider" />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
          {testimonials.map((t) => (
            <div key={t.author} className="fade-in glass" style={{ padding: '2.5rem', border: '1px solid var(--glass-border)' }}>
              <p style={{ color: 'var(--gold)', fontSize: '2.5rem', lineHeight: 1, marginBottom: '1rem', fontFamily: "'Playfair Display', serif" }}>"</p>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, fontStyle: 'italic', marginBottom: '2rem', fontSize: '0.95rem' }}>{t.quote}</p>
              <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.2rem' }}>
                <p style={{ color: 'var(--text-primary)', fontWeight: 600, fontSize: '0.9rem' }}>{t.author}</p>
                <p style={{ color: 'var(--gold)', fontSize: '0.75rem', letterSpacing: '0.1em', marginTop: '0.2rem' }}>{t.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" style={{ padding: '8rem 2rem', background: 'var(--bg-dark-2)' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div className="fade-in" style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <p style={{ color: 'var(--gold)', fontSize: '0.75rem', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '1rem' }}>Find Us</p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '1rem', color: 'var(--text-primary)' }}>
            Contact
          </h2>
          <div className="gold-divider" />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '3rem', textAlign: 'center' }}>
          {[
            { icon: '📍', label: 'Address', lines: ['15 Mayfair Lane', 'London, W1K 4PL'] },
            { icon: '📞', label: 'Telephone', lines: ['+44 (0)20 7123 4567', 'Mon–Sat, 10am–10pm'] },
            { icon: '✉', label: 'Email', lines: ['reservations@aureum.co.uk', 'enquiries@aureum.co.uk'] },
            { icon: '🕐', label: 'Hours', lines: ['Tue–Sat: 18:30–22:30', 'Closed Sun & Mon'] },
          ].map((item) => (
            <div key={item.label} className="fade-in glass" style={{ padding: '2.5rem 1.5rem', border: '1px solid var(--glass-border)' }}>
              <p style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>{item.icon}</p>
              <p style={{ color: 'var(--gold)', fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '1rem' }}>{item.label}</p>
              {item.lines.map((line) => (
                <p key={line} style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.7 }}>{line}</p>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer style={{ background: 'var(--bg-dark)', borderTop: '1px solid var(--border-color)', padding: '3rem 2rem', textAlign: 'center' }}>
      <p style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.4rem', color: 'var(--gold)', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>AUREUM</p>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '2rem' }}>Fine Dining · Mayfair, London</p>
      <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', marginBottom: '2rem' }}>
        {['Instagram', 'Facebook', 'Twitter'].map((s) => (
          <a key={s} href="#" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '0.8rem', letterSpacing: '0.1em', transition: 'color 0.3s' }} onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--gold)')} onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}>
            {s}
          </a>
        ))}
      </div>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.75rem' }}>© {new Date().getFullYear()} Aureum. All rights reserved.</p>
    </footer>
  )
}

// ── Main page ─────────────────────────────────────────────────────────────
function AureumHome() {
  const [theme, setTheme] = useState('dark')

  useScrollAnimation()

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    document.documentElement.setAttribute('data-theme', next)
  }

  return (
    <>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <Hero />
      <About />
      <Menu />
      <SignatureDishes />
      <Gallery />
      <Reservations />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  )
}
