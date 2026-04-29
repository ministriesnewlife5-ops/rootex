import { BrowserRouter, Routes, Route } from 'react-router-dom';

import './styles/globals.css';
import './styles/Navbar.css';
import './styles/Hero.css';
import './styles/sections.css';
import './styles/GetQuote.css';
import './styles/About.css';
import './styles/InnerPages.css';

import Navbar  from './components/Navbar';
import Footer  from './components/Footer';

import HomePage     from './pages/HomePage';
import AboutPage    from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import ProcessPage  from './pages/ProcessPage';
import TeamPage     from './pages/TeamPage';
import FAQPage      from './pages/FAQPage';
import ContactPage  from './pages/ContactPage';

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/"         element={<HomePage />}     />
        <Route path="/about"    element={<AboutPage />}    />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/process"  element={<ProcessPage />}  />
        <Route path="/team"     element={<TeamPage />}     />
        <Route path="/faq"      element={<FAQPage />}      />
        <Route path="/contact"  element={<ContactPage />}  />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}
