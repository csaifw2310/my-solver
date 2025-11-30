import { Helmet } from 'react-helmet-async';
import { HeroSection } from '../sections/HeroSection';
import { ServicesSection } from '../sections/ServicesSection';
import { PortfolioSection } from '../sections/PortfolioSection';
import { TestimonialsSection } from '../sections/TestimonialsSection';
import { CallToActionSection } from '../sections/CallToActionSection';

export const HomePage = () => {
  return (
    <>
      <Helmet>
        <title>Home - SOLVER Marketing Agency</title>
        <meta name="description" content="Grow your business with SOLVER's cutting-edge digital marketing strategies" />
      </Helmet>
      <HeroSection />
      <ServicesSection />
      <PortfolioSection />
      <TestimonialsSection />
      <CallToActionSection />
    </>
  );
};
