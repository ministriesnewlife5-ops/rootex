import CTA from '../components/CTA';

const SERVICES = [
  {
    icon: '🔍', num: '01', title: 'Penetration Testing',
    desc: 'Identifying vulnerabilities before they are exploited by attackers. We simulate real-world attacks to keep your systems secure.',
  },
  {
    icon: '🛡️', num: '02', title: 'Vulnerability Assessment & Penetration Testing (VAPT)',
    desc: 'Comprehensive security assessments that help detect vulnerabilities and recommend improvements to fortify your defenses.',
  },
  {
    icon: '📱', num: '03', title: 'Mobile Security',
    desc: 'Securing mobile applications and devices against evolving cyber threats, ensuring user data remains safe.',
  },
  {
    icon: '🤖', num: '04', title: 'Android Testing',
    desc: 'Specialized testing for Android applications to identify and resolve security issues, enhancing app safety and performance.',
  },
  {
    icon: '⚡', num: '05', title: 'Application Security',
    desc: 'Protecting web and mobile applications from security threats with proactive measures that address potential risks early.',
  },
  {
    icon: '🎓', num: '06', title: 'Corporate Training',
    desc: 'Empowering your team with knowledge on cybersecurity best practices, risk management, and compliance standards.',
  },
  {
    icon: '🐛', num: '07', title: 'Bug Bounty Management',
    desc: 'Engaging the global community to identify vulnerabilities through a structured bug bounty program, enhancing your security posture.',
  },
  {
    icon: '🔬', num: '08', title: 'Digital Forensics',
    desc: 'Investigating and analysing digital footprints to uncover evidence in cybercrimes, ensuring accurate data for legal proceedings.',
  },
  {
    icon: '📋', num: '09', title: 'Secure Code Review',
    desc: 'Reviewing your source code to identify vulnerabilities and improving security during the development lifecycle.',
  },
];

export default function ServicesPage() {
  return (
    <main className="inner-page">

      {/* ── SERVICES MAIN SECTION ── */}
      <section className="svcp-section">
        <div className="svcp-inner">

          {/* Header row — title left, subtitle right */}
          <div className="svcp-header">
            <div className="svcp-header__left">
              <div className="section-tag">What We Do</div>
              <h1 className="svcp-main-title">Our Best<br />Services</h1>
            </div>
            <div className="svcp-header__right">
              <p className="svcp-header__sub">
                From securing your digital fortress to empowering your team,
                we've got every corner covered.
              </p>
            </div>
          </div>

          {/* 3-column grid */}
          <div className="svcp-grid">
            {SERVICES.map(s => (
              <div className="svcp-card" key={s.num}>
                <div className="svcp-card__icon">{s.icon}</div>
                <h3 className="svcp-card__title">{s.title}</h3>
                <p className="svcp-card__desc">{s.desc}</p>
                <div className="svcp-card__num">{s.num}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ACTIONABLE INTELLIGENCE ── */}
      <section className="svc-intel">
        <div className="svc-intel__inner">

          <div className="svc-intel__left">
            <div className="section-tag">Deliverables</div>
            <h2 className="svc-intel__title">Actionable Intelligence</h2>
            <p className="svc-intel__desc">
              We don't just dump a PDF. We provide a dynamic remediation
              roadmap that developers can actually use.
            </p>
            <div className="svc-intel__items">
              {[
                { title: 'Executive Summary',       sub: 'Non-technical impact analysis for stakeholders.'     },
                { title: 'Technical Reproduction',  sub: 'Copy-paste steps to verify findings.'                },
                { title: 'Remediation Code',        sub: 'Patches and config fixes tailored to your stack.'    },
                { title: 'Risk Scoring',            sub: 'CVSS v3.1 scoring contextualised for your business.' },
              ].map(item => (
                <div className="svc-intel__item" key={item.title}>
                  <div className="svc-intel__item-check">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <circle cx="7" cy="7" r="6.5" stroke="#00C88C"/>
                      <path d="M4 7l2 2 4-4" stroke="#00C88C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div>
                    <div className="svc-intel__item-title">{item.title}</div>
                    <div className="svc-intel__item-sub">{item.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="svc-intel__right">
            <div className="svc-report-terminal">
              <div className="svc-report-terminal__header">
                <span className="srt-dot srt-dot--r" />
                <span className="srt-dot srt-dot--y" />
                <span className="srt-dot srt-dot--g" />
                <span className="srt-title">root@rootx-labs:~# ./generate_report.sh</span>
              </div>
              <div className="svc-report-terminal__body">
                <div className="srt-severity-row">
                  <span className="srt-critical">CRITICAL</span>
                  <span className="srt-id">ID: VULN-2024-001</span>
                </div>
                <div className="srt-vuln-title">SQL Injection in Auth Module</div>
                <div className="srt-code-block">
                  <div className="srt-code-line"><span className="srt-method">POST</span><span className="srt-path"> /api/v1/login HTTP/1.1</span></div>
                  <div className="srt-code-line srt-dim">Host: target.com</div>
                  <div className="srt-code-line srt-dim">Content-Type: application/json</div>
                  <div className="srt-code-line srt-spacer" />
                  <div className="srt-code-line srt-payload">{'{"username": "admin\' OR \'1\'=\'1", "password": "..."}'}</div>
                </div>
                <div className="srt-fix-row">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <circle cx="7" cy="7" r="6.5" stroke="#00C88C"/>
                    <path d="M4 7l2 2 4-4" stroke="#00C88C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <span className="srt-fix-label">Verified Fix Available</span>
                </div>
                <div className="srt-meta-row">
                  <div className="srt-meta-chip">
                    <span className="srt-meta-label">CVSS Score</span>
                    <span className="srt-meta-val srt-critical-text">9.8</span>
                  </div>
                  <div className="srt-meta-chip">
                    <span className="srt-meta-label">Affected</span>
                    <span className="srt-meta-val">Auth endpoint</span>
                  </div>
                  <div className="srt-meta-chip">
                    <span className="srt-meta-label">Status</span>
                    <span className="srt-meta-val srt-green">Open</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      <CTA />
    </main>
  );
}
