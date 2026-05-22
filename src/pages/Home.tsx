import React from 'react';
import Hero from '../components/Hero';
import ServicesGrid from '../components/ServicesGrid';
import AboutSection from '../components/AboutSection';
import Gallery from '../components/Gallery';
import Testimonials from '../components/Testimonials';
import ContactInfo from '../components/ContactInfo';
import Map from '../components/Map';

interface HomeProps {
  navigate: (path: string) => void;
}

const Home: React.FC<HomeProps> = ({ navigate }) => {
  return (
    <>
      <Hero />
      <div id="servicos">
        <ServicesGrid />
      </div>
      <div id="sobre">
        <AboutSection />
      </div>
      <Gallery />
      <Testimonials />
      <div id="contato">
        <ContactInfo />
        <Map />
      </div>
    </>
  );
};

export default Home;
