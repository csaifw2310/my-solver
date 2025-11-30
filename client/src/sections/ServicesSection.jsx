import { useEffect, useState } from 'react';
import { ServiceCard } from '../components/Card';
import { useServices } from '../hooks/useApi';

export const ServicesSection = () => {
  const { getServices, loading } = useServices();
  const [services, setServices] = useState([]);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const data = await getServices();
        setServices(data.slice(0, 6)); // Show first 6 services
      } catch (error) {
        console.error('Failed to load services:', error);
      }
    };
    fetchServices();
  }, [getServices]);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="bg-gradient-to-b from-white to-purple-50 section-padding">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 bg-clip-text text-transparent">
            Our Services
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Comprehensive digital marketing solutions tailored to your business needs
          </p>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <p>Loading services...</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service) => (
                <ServiceCard
                  key={service._id}
                  icon={service.icon}
                  title={service.title}
                  description={service.shortDescription || service.description}
                  pricing={service.pricing}
                />
              ))}
            </div>

            <div className="text-center mt-12">
              <button
                onClick={() => scrollToSection('contact')}
                className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-lg hover:shadow-lg transition-all"
              >
                View All Services
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
};
