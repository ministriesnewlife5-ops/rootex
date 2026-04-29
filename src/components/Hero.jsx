import { useNavigate } from 'react-router-dom';
import '../styles/Hero.css';

const STATS = [
  { num: '100', suffix: '%', label: 'Commitment'        },
  { num: '10',  suffix: '+', label: 'Successful Pilots' },
  { num: '15',  suffix: '+', label: 'Core Team Members' },
  { num: '20',  suffix: '+', label: 'Companies Trusted' },
];

const HIGHLIGHTS = [
  'VAPT',
  'Application Security',
  'Corporate Training',
  'Secure Code Review',
];

export default function Hero() {
  const navigate = useNavigate();

  const go = (path) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="hero">
      <div className="hero__orb" />
      <div className="hero__orb2" />

      <div className="hero__content">
        <div className="hero__badge">
          <div className="hero__badge-dot" />
          A Unit of ROOTECSTAK — Chennai, India
        </div>

        <h1 className="hero__title">
          RootX<br />
          <span className="accent">Protecting</span><br />
          <span className="muted">What Matters.</span>
        </h1>

        <p className="hero__sub">
          A dynamic cybersecurity service provider specialising in tailored solutions
          that address the ever-evolving challenges of the digital world. We protect
          your data, your applications, and your brand.
        </p>

        <div className="hero__chips">
          {HIGHLIGHTS.map(h => (
            <span className="hero__chip" key={h}>{h}</span>
          ))}
          <span className="hero__chip hero__chip--more">+ more</span>
        </div>

        <div className="hero__actions">
          <button className="btn-primary" onClick={() => go('/about')}>
            Get Started →
          </button>
          <button className="btn-outline" onClick={() => go('/services')}>
            Explore Services
          </button>
        </div>

        <div className="hero__stats">
          {STATS.map(s => (
            <div key={s.label}>
              <div className="hero__stat-num">{s.num}<span>{s.suffix}</span></div>
              <div className="hero__stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
