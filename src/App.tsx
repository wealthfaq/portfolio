/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useState} from 'react';
import {Navbar} from './components/Navbar';
import {HeroSection} from './components/HeroSection';
import {AboutSection} from './components/AboutSection';
import {ProjectsSection} from './components/ProjectsSection';
import {ResultsSection} from './components/ResultsSection';
import {ServicesSection} from './components/ServicesSection';
import {ContactSection} from './components/ContactSection';
import {Footer} from './components/Footer';

export default function App() {
  const [selectedService, setSelectedService] = useState(
    'Free E-commerce Consultation'
  );

  const handleStartProject = () => {
    setSelectedService('Free E-commerce Consultation');
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({behavior: 'smooth'});
  };

  return (
    <div className="min-h-screen bg-white text-[#111111]">
      <Navbar onSelectService={setSelectedService} />
      <main>
        <HeroSection onStartProject={handleStartProject} />
        <AboutSection />
        <ProjectsSection />
        <ResultsSection />
        <ServicesSection onSelectService={setSelectedService} />
        <ContactSection
          selectedService={selectedService}
          onServiceChange={setSelectedService}
        />
      </main>
      <Footer />
    </div>
  );
}
