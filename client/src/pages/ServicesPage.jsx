import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { ServiceCard } from '../components/Card';
import { useServices } from '../hooks/useApi';
import { Button } from '../components/Button';

export const ServicesPage = () => {
  const { getServices, loading } = useServices();
  const [services, setServices] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const data = await getServices(selectedCategory);
        setServices(data);
      } catch (error) {
        console.error('Failed to load services:', error);
      }
    };
    fetchServices();
  }, [selectedCategory, getServices]);

  const categories = ['digital', 'marketing', 'branding', 'strategy', 'development'];

  return (
    <>
      <Helmet>
        <title>Services - SOLVER Marketing Agency</title>
        <meta name="description" content="Explore our comprehensive digital marketing and web development services" />
      </Helmet>

      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="container-custom text-center">
          <h1 className="text-5xl font-bold mb-4">Our Services</h1>
          <p className="text-xl max-w-2xl mx-auto">
            Comprehensive solutions for all your digital marketing needs
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            <Button
              variant={selectedCategory === null ? 'primary' : 'secondary'}
              onClick={() => setSelectedCategory(null)}
            >
              All Services
            </Button>
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? 'primary' : 'secondary'}
                onClick={() => setSelectedCategory(category)}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </Button>
            ))}
          </div>

          {loading ? (
            <div className="text-center py-12">
              <p>Loading services...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service) => (
                <ServiceCard
                  key={service._id}
                  icon={service.icon}
                  title={service.title}
                  description={service.description}
                  pricing={service.pricing}
                />
              ))}
            </div>
          )}

          {!loading && services.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-600">No services found in this category.</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
};
