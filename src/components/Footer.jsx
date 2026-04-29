import { useNavigate } from 'react-router-dom';

const SOCIAL = [
  { label: 'Ig', href: 'https://www.instagram.com/rootx.services'        },
  { label: 'Li', href: 'https://www.linkedin.com/company/rootx-services/' },
  { label: 'Tw', href: '#' },
  { label: 'Fb', href: '#' },
];

export default function Footer() {
  const navigate = useNavigate();

  const go = (e, path) => {
    e.preventDefault();
    navigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="footer__grid">
        <div className="footer__brand">
          <a href="/" onClick={e => go(e, '/')} style={{ display:'flex', alignItems:'center', gap:12, textDecoration:'none' }}>
            <img src="/logo.png" alt="RootX" style={{ width:44, height:44, objectFit:'contain' }} />
           {/* <span style={{ fontFamily:'var(--font-head)', fontSize:20, fontWeight:800, color:'var(--text)' }}>RootX</span> */}
          </a>
          <p>Protecting what matters most through world-class cybersecurity services, training, and intelligence.</p>
          <div className="social-links">
            {SOCIAL.map(s => (
              <a key={s.label} href={s.href} className="social-link" target="_blank" rel="noreferrer">
                {s.label}
              </a>
            ))}
          </div>
        </div>

        <div className="footer__col">
          <h4>Company</h4>
          <ul>
            <li><a href="/about"    onClick={e => go(e, '/about')}>About Us</a></li>
            <li><a href="/team"     onClick={e => go(e, '/team')}>Our Team</a></li>
            <li><a href="/about"    onClick={e => go(e, '/about')}>Careers</a></li>
            <li><a href="/faq"      onClick={e => go(e, '/faq')}>FAQ</a></li>
          </ul>
        </div>

        <div className="footer__col">
          <h4>Services</h4>
          <ul>
            <li><a href="/services" onClick={e => go(e, '/services')}>VAPT</a></li>
            <li><a href="/services" onClick={e => go(e, '/services')}>Penetration Testing</a></li>
            <li><a href="/services" onClick={e => go(e, '/services')}>Mobile Security</a></li>
            <li><a href="/services" onClick={e => go(e, '/services')}>Secure Code Review</a></li>
          </ul>
        </div>

        <div className="footer__col">
          <h4>Contact</h4>
          <ul>
            <li><a href="tel:+918072331337">+91 80723 31337</a></li>
            <li><a href="mailto:info@therootx.com">info@therootx.com</a></li>
            <li><a href="/about" onClick={e => go(e, '/about')}>Chennai, India</a></li>
            <li><a href="/process" onClick={e => go(e, '/process')}>How We Work</a></li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <p>© 2024 RootX. All rights reserved.</p>
        <p style={{ color:'var(--text3)', fontSize:13 }}>Designed with security in mind.</p>
      </div>
    </footer>
  );
}
