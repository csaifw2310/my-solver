import React from 'react';
import { HelmetProvider, Helmet } from 'react-helmet-async';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HeroSection } from './sections/HeroSection';
import { ServicesSection } from './sections/ServicesSection';
import { PortfolioSection } from './sections/PortfolioSection';
import { TestimonialsSection } from './sections/TestimonialsSection';
import { CallToActionSection } from './sections/CallToActionSection';
import { ContactSection } from './sections/ContactSection';
import './styles/index.css';
import AdminRoutes from './admin/AdminRoutes.jsx';

function App() {
  return (
    <HelmetProvider>
      <Helmet>
        <title>SOLVER - Marketing Agency</title>
        <meta name="description" content="Transform your business with cutting-edge digital marketing solutions" />
      </Helmet>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        {/* Admin Routes are registered alongside the public page; BrowserRouter wraps App in main.jsx */}
        <AdminRoutes />
        <main className="flex-grow">
          <section id="home">
            <HeroSection />
          </section>
          <section id="services">
            <ServicesSection />
          </section>
          <section id="portfolio">
            <PortfolioSection />
          </section>
          <section id="testimonials">
            <TestimonialsSection />
          </section>
          <section id="contact">
            <ContactSection />
          </section>
          <CallToActionSection />
        </main>
        <Footer />
      </div>
    </HelmetProvider>
  );
}

export default App;
