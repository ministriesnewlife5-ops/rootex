import GetQuote from '../components/GetQuote';

export default function ContactPage() {
  return (
    <main className="inner-page">

      {/* Hero */}
      <section className="inner-hero">
        <div className="inner-hero__orb" />
        <div className="inner-hero__content">
          <div className="section-tag">Contact Us</div>
          <h1 className="inner-hero__title">
            Get a Quote<br />
            <span className="inner-hero__accent">Let's Talk Security</span>
          </h1>
          <p className="inner-hero__sub">
            Tell us about your systems and we'll get back to you within 24 hours
            with a custom proposal — no commitment required.
          </p>
        </div>
      </section>

      <GetQuote />

    </main>
  );
}
