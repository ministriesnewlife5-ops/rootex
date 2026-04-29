import Hero       from '../components/Hero';
import Services   from '../components/Services';
import HowItWorks from '../components/HowItWorks';
import Team       from '../components/Team';
import FAQ        from '../components/FAQ';
import CTA        from '../components/CTA';

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Services />
      <HowItWorks />
      <Team />
      <FAQ />
      <CTA />
    </main>
  );
}
