import { useNavigate } from 'react-router-dom';

export default function CTA() {
  const navigate = useNavigate();

  const goContact = () => {
    navigate('/contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="cta" id="contact">
      <div className="cta__inner">
        <div className="section-tag">Get Protected</div>
        <h2 className="cta__title">
          Protect What Matters<br />
          <span>With Us Now.</span>
        </h2>
        <p className="cta__sub">
          Don't wait for a breach to take security seriously. Our team is ready
          to assess your vulnerabilities and build your defenses.
        </p>
        <div className="cta__actions">
          <button
            className="btn-primary"
            style={{ fontSize: '16px', padding: '16px 32px' }}
            onClick={goContact}
          >
            Get a Quote →
          </button>
          <a
            href="tel:+918072331337"
            className="btn-outline"
            style={{ fontSize: '16px', padding: '16px 32px' }}
          >
            📞 +91 80723 31337
          </a>
        </div>
        <div className="contact-pill">
          <div className="contact-pill__dot" />
          info@therootx.com · Chennai, India
        </div>
      </div>
    </section>
  );
}
