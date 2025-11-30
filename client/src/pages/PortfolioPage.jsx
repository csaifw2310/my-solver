import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { PortfolioCard } from '../components/Card';
import { usePortfolio } from '../hooks/useApi';
import { Button } from '../components/Button';

export const PortfolioPage = () => {
  const { getPortfolio, loading } = usePortfolio();
  const [portfolio, setPortfolio] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);

  useEffect(() => {
    const fetchPortfolio = async () => {
      try {
        const data = await getPortfolio(selectedCategory);
        setPortfolio(data);
      } catch (error) {
        console.error('Failed to load portfolio:', error);
      }
    };
    fetchPortfolio();
  }, [selectedCategory, getPortfolio]);

  const categories = ['web', 'mobile', 'branding', 'marketing', 'design'];

  return (
    <>
      <Helmet>
        <title>Portfolio - SOLVER Marketing Agency</title>
        <meta name="description" content="View our successful projects and case studies" />
      </Helmet>

      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="container-custom text-center">
          <h1 className="text-5xl font-bold mb-4">Our Portfolio</h1>
          <p className="text-xl max-w-2xl mx-auto">
            Showcasing our best work across different industries
          </p>
        </div>
      </section>

      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            <Button
              variant={selectedCategory === null ? 'primary' : 'secondary'}
              onClick={() => setSelectedCategory(null)}
            >
              All Projects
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
              <p>Loading portfolio...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {portfolio.map((project) => (
                <PortfolioCard
                  key={project._id}
                  image={project.image}
                  title={project.title}
                  category={project.category}
                  link={project.link}
                />
              ))}
            </div>
          )}

          {!loading && portfolio.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-600">No projects found in this category.</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
};
