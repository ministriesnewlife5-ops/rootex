import { useState } from 'react';

const STEPS = [
  {
    title: 'Reach Out to Us',
    desc: 'Connect with our cybersecurity team to discuss your requirements, goals, and expectations.',
    terminal: [
      { type: 'prompt', text: 'rootx --init contact' },
      { type: 'out',    text: '⠿ Connecting to RootX secure channel...' },
      { type: 'ok',     text: '✓ Channel established [TLS 1.3]' },
      { type: 'out',    text: '⠿ Team notified: info@therootx.com' },
      { type: 'ok',     text: '✓ Response within 24 hours guaranteed' },
      { type: 'out',    text: '⠿ Phone: +91 80723 31337 available' },
      { type: 'cursor', text: 'Awaiting your message ' },
    ],
  },
  {
    title: 'Complete a Pre-Assessment Form',
    desc: 'Provide detailed insights about your web application and systems by filling out a simple form.',
    terminal: [
      { type: 'prompt', text: 'rootx --form pre-assessment' },
      { type: 'out',    text: '⠿ Loading secure intake form...' },
      { type: 'ok',     text: '✓ Form template loaded' },
      { type: 'out',    text: 'Fields: target_url, tech_stack, scope...' },
      { type: 'ok',     text: '✓ All required fields detected' },
      { type: 'out',    text: '⠿ Encrypting and submitting...' },
      { type: 'cursor', text: '✓ Form submitted securely ' },
    ],
  },
  {
    title: 'Review the Proposal',
    desc: 'Meet with us to go over our testing strategy, project timeline, and cost breakdown tailored to your needs.',
    terminal: [
      { type: 'prompt', text: 'rootx --proposal generate' },
      { type: 'out',    text: '⠿ Generating custom proposal...' },
      { type: 'ok',     text: '✓ Threat model created' },
      { type: 'ok',     text: '✓ Timeline: estimated & confirmed' },
      { type: 'ok',     text: '✓ Cost breakdown: transparent & fair' },
      { type: 'out',    text: '⠿ No hidden fees applied' },
      { type: 'cursor', text: '✓ Proposal ready for your review ' },
    ],
  },
  {
    title: 'Sign the NDA and Agreement',
    desc: 'Safeguard your data with a Non-Disclosure Agreement and finalise our partnership.',
    terminal: [
      { type: 'prompt', text: 'rootx --sign nda agreement.pdf' },
      { type: 'out',    text: '⠿ Loading NDA document...' },
      { type: 'ok',     text: '✓ Document verified [SHA-256]' },
      { type: 'out',    text: '⠿ Applying digital signature...' },
      { type: 'ok',     text: '✓ NDA signed and timestamped' },
      { type: 'ok',     text: '✓ Agreement finalised' },
      { type: 'cursor', text: '✓ Partnership active ' },
    ],
  },
  {
    title: 'Begin Testing',
    desc: 'Our experts will initiate the penetration testing process, ensuring you\'re informed every step of the way.',
    terminal: [
      { type: 'prompt', text: 'rootx --scan --target client.com' },
      { type: 'out',    text: '⠿ Initialising pentest modules...' },
      { type: 'ok',     text: '✓ Recon complete: endpoints mapped' },
      { type: 'warn',   text: '⚠ CVE-2024-3891 detected [HIGH]' },
      { type: 'err',    text: '✗ SQL injection: /api/login' },
      { type: 'out',    text: '⠿ Documenting findings...' },
      { type: 'cursor', text: '✓ Detailed report generated ' },
    ],
  },
];

function TermLine({ line, index }) {
  return (
    <div className="term-line" style={{ animationDelay: `${index * 0.3}s` }}>
      {line.type === 'prompt' && (
        <><span className="term-prompt">$ </span><span className="term-cmd">{line.text}</span></>
      )}
      {line.type === 'out'    && <span className="term-out">{line.text}</span>}
      {line.type === 'ok'     && <span className="term-ok">{line.text}</span>}
      {line.type === 'warn'   && <span className="term-warn">{line.text}</span>}
      {line.type === 'err'    && <span className="term-err">{line.text}</span>}
      {line.type === 'cursor' && (
        <><span className="term-out">{line.text}</span><span className="term-cursor" /></>
      )}
    </div>
  );
}

export default function HowItWorks() {
  const [active, setActive] = useState(0);
  const [key,    setKey]    = useState(0);

  const select = (idx) => { setActive(idx); setKey(k => k + 1); };

  return (
    <section className="how" id="how">
      <div className="section-inner">
        <div className="how__grid">
          <div>
            <div className="section-tag">Our Process</div>
            <h2 className="section-h2">Securing your business<br />is just five steps away</h2>
            <p className="section-sub" style={{ marginBottom: '40px' }}>
              Getting started with RootX is simple. Follow these steps and
              our experts take care of the rest.
            </p>

            {STEPS.map((step, idx) => (
              <div
                key={idx}
                className={`step-item ${active === idx ? 'active' : ''}`}
                onClick={() => select(idx)}
              >
                <div className="step-item__num">0{idx + 1}</div>
                <div>
                  <div className="step-item__title">{step.title}</div>
                  <div className="step-item__desc">{step.desc}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="terminal">
            <div className="terminal__header">
              <div className="terminal__dot terminal__dot--r" />
              <div className="terminal__dot terminal__dot--y" />
              <div className="terminal__dot terminal__dot--g" />
              <span className="terminal__title">rootx-scan — bash</span>
            </div>
            <div className="terminal__body" key={key}>
              {STEPS[active].terminal.map((line, i) => (
                <TermLine key={i} line={line} index={i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
