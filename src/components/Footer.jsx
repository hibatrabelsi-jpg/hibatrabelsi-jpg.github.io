import { Link } from 'react-router-dom';
import { LANDING_PAGES } from '../constants/landingPages';
import { ARTICLES } from '../constants/articles';
import { OPEN_COOKIE_SETTINGS } from '../utils/consent';

/**
 * Footer Component
 * Contains links to legal pages and contact info
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      style={{
        background: 'rgba(0, 0, 0, 0.3)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        borderTop: '1px solid rgba(246, 222, 205, 0.08)',
        padding: '30px 20px',
        marginTop: '100px',
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '30px',
          marginBottom: '30px',
        }}
      >
        {/* Brand */}
        <div>
          <h3
            style={{
              color: 'white',
              fontFamily: "var(--serif)",
              fontSize: '16px',
              marginBottom: '10px',
            }}
          >
            Hiba<span style={{ color: '#f6decd' }}>Travel</span>
          </h3>
          <p style={{ color: 'rgba(255, 255, 255, 0.6)', fontSize: '14px', lineHeight: '1.4', margin: 0 }}>
            Voyages sur mesure
          </p>
          <p
            style={{
              color: '#f6decd',
              fontSize: '14px',
              marginTop: '8px',
              fontWeight: 'bold',
            }}
          >
            <a href="mailto:hibatravelplanner@gmail.com" style={{ color: 'inherit', textDecoration: 'none' }}>hibatravelplanner@gmail.com</a>
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4
            style={{
              color: '#f6decd',
              fontSize: '14px',
              marginBottom: '10px',
              fontWeight: 'bold',
              margin: '0 0 10px 0'
            }}
          >
            Navigation
          </h4>
          <ul
            style={{
              listStyle: 'none',
              padding: 0,
              margin: 0,
            }}
          >
            <li style={{ marginBottom: '10px' }}>
              <Link
                to="/#contact"
                style={{
                  color: 'rgba(255, 255, 255, 0.7)',
                  textDecoration: 'none',
                  fontSize: '14px',
                }}
                onMouseEnter={(e) => (e.target.style.color = '#f6decd')}
                onMouseLeave={(e) => (e.target.style.color = 'rgba(255, 255, 255, 0.8)')}
              >
                Contact
              </Link>
            </li>
            <li style={{ marginBottom: '10px' }}>
              <Link
                to="/business"
                style={{
                  color: 'rgba(255, 255, 255, 0.8)',
                  textDecoration: 'none',
                  fontSize: '14px',
                }}
                onMouseEnter={(e) => (e.target.style.color = '#f6decd')}
                onMouseLeave={(e) => (e.target.style.color = 'rgba(255, 255, 255, 0.7)')}
              >
                B2B / Business
              </Link>
            </li>
            {[...Object.values(LANDING_PAGES), ...ARTICLES.map((x) => ({ slug: `blog/${x.slug}`, navLabel: x.short }))].map((page) => (
              <li key={page.slug} style={{ marginBottom: '10px' }}>
                <Link
                  to={`/${page.slug}`}
                  style={{ color: 'rgba(255, 255, 255, 0.8)', textDecoration: 'none', fontSize: '14px' }}
                  onMouseEnter={(e) => (e.target.style.color = '#f6decd')}
                  onMouseLeave={(e) => (e.target.style.color = 'rgba(255, 255, 255, 0.8)')}
                >
                  {page.navLabel}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Legal Links */}
        <div>
          <h4
            style={{
              color: '#f6decd',
              fontSize: '14px',
              marginBottom: '10px',
              fontWeight: 'bold',
              margin: '0 0 10px 0'
            }}
          >
            Légal & Confidentialité
          </h4>
          <ul
            style={{
              listStyle: 'none',
              padding: 0,
              margin: 0,
            }}
          >
            <li style={{ marginBottom: '10px' }}>
              <Link
                to="/legal"
                style={{
                  color: 'rgba(255, 255, 255, 0.8)',
                  textDecoration: 'none',
                  fontSize: '14px',
                }}
                onMouseEnter={(e) => (e.target.style.color = '#f6decd')}
                onMouseLeave={(e) => (e.target.style.color = 'rgba(255, 255, 255, 0.7)')}
              >
                Mentions Légales
              </Link>
            </li>
            <li style={{ marginBottom: '10px' }}>
              <Link
                to="/legal"
                style={{
                  color: 'rgba(255, 255, 255, 0.8)',
                  textDecoration: 'none',
                  fontSize: '14px',
                }}
                onMouseEnter={(e) => (e.target.style.color = '#f6decd')}
                onMouseLeave={(e) => (e.target.style.color = 'rgba(255, 255, 255, 0.7)')}
              >
                Politique de Confidentialité
              </Link>
            </li>
            <li style={{ marginBottom: '10px' }}>
              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS))}
                style={{
                  color: 'rgba(255, 255, 255, 0.8)',
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  fontFamily: 'inherit',
                  fontSize: '14px',
                  cursor: 'pointer',
                }}
                onMouseEnter={(e) => (e.target.style.color = '#f6decd')}
                onMouseLeave={(e) => (e.target.style.color = 'rgba(255, 255, 255, 0.8)')}
              >
                Paramètres Cookies
              </button>
            </li>
          </ul>
        </div>

        {/* Logo signature — 4e colonne, aligné à droite sur desktop */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <img
            src="/logo-light.png"
            alt="Logo Hiba Travel Planner — montgolfière au-dessus des dunes du désert"
            loading="lazy"
            style={{ height: '170px', width: 'auto', display: 'block', opacity: 0.9 }}
          />
        </div>
      </div>

      {/* Copyright */}
      <div
        style={{
          borderTop: '1px solid rgba(246, 222, 205, 0.05)',
          paddingTop: '15px',
          textAlign: 'center',
          color: 'rgba(255, 255, 255, 0.7)',
          fontSize: '14px',
        }}
      >
        <p style={{ margin: 0 }}>
          © {currentYear} Hiba Travel Planner
        </p>
        <p style={{ margin: '3px 0 0' }}>
          Fait avec ❤️ et passion
        </p>
      </div>
    </footer>
  );
}
