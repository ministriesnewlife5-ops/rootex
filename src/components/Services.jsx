const SERVICES = [
  {
    icon: '🔍',
    title: 'Penetration Testing',
    desc: 'Identifying vulnerabilities before they are exploited by attackers. We simulate real-world attacks to keep your systems secure.',
    num: '01',
    href: 'https://therootx.com/penetration-testing',
  },
  {
    icon: '🛡️',
    title: 'Vulnerability Assessment & Penetration Testing (VAPT)',
    desc: 'Comprehensive security assessments that help detect vulnerabilities and recommend improvements to fortify your defenses.',
    num: '02',
    href: 'https://therootx.com/vapt',
  },
  {
    icon: '📱',
    title: 'Mobile Security',
    desc: 'Securing mobile applications and devices against evolving cyber threats, ensuring user data remains safe.',
    num: '03',
    href: 'https://therootx.com/mobile-security',
  },
  {
    icon: '🤖',
    title: 'Android Testing',
    desc: 'Specialized testing for Android applications to identify and resolve security issues, enhancing app safety and performance.',
    num: '04',
    href: 'https://therootx.com/android-testing',
  },
  {
    icon: '⚡',
    title: 'Application Security',
    desc: 'Protecting web and mobile applications from security threats with proactive measures that address potential risks early.',
    num: '05',
    href: 'https://therootx.com/application-security',
  },
  {
    icon: '🎓',
    title: 'Corporate Training',
    desc: 'Empowering your team with knowledge on cybersecurity best practices, risk management, and compliance standards.',
    num: '06',
    href: 'https://therootx.com/corporate-training',
  },
  {
    icon: '🐛',
    title: 'Bug Bounty Management',
    desc: 'Engaging the global community to identify vulnerabilities through a structured bug bounty program, enhancing your security posture.',
    num: '07',
    href: 'https://therootx.com/bugbounty-management',
  },
  {
    icon: '🔬',
    title: 'Digital Forensics',
    desc: 'Investigating and analysing digital footprints to uncover evidence in cybercrimes, ensuring accurate data for legal proceedings.',
    num: '08',
    href: 'https://therootx.com/digital-forensic',
  },
  {
    icon: '📋',
    title: 'Secure Code Review',
    desc: 'Reviewing your source code to identify vulnerabilities and improving security during the development lifecycle.',
    num: '09',
    href: 'https://therootx.com/secure-code-review',
  },
];

export default function Services() {
  return (
    <section className="services" id="services">
      <div className="section-inner">
        <div className="services__header">
          <div>
            <div className="section-tag">What We Do</div>
            <h2 className="section-h2">Our Best<br />Services</h2>
          </div>
          <p className="section-sub">
            From securing your digital fortress to empowering your team,
            we've got every corner covered.
          </p>
        </div>

        <div className="services__grid">
          {SERVICES.map(s => (
            <div className="service-card" key={s.num}>
              <div className="service-card__icon">{s.icon}</div>
              <div className="service-card__arrow">↗</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <div className="service-card__num">{s.num}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
