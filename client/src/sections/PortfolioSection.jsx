import { useEffect, useState } from 'react';
import { PortfolioCard } from '../components/Card';
import { usePortfolio } from '../hooks/useApi';

export const PortfolioSection = () => {
  const { getPortfolio, loading } = usePortfolio();
  const [portfolio, setPortfolio] = useState([]);

  useEffect(() => {
    const fetchPortfolio = async () => {
      try {
        const data = await getPortfolio(null, true); // Get featured items
        setPortfolio(data.slice(0, 6)); // Show first 6 projects
      } catch (error) {
        console.error('Failed to load portfolio:', error);
      }
    };
    fetchPortfolio();
  }, [getPortfolio]);

  return (
    <section className="bg-gradient-to-b from-purple-50 to-white section-padding">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 bg-clip-text text-transparent">
            Our Portfolio
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Showcasing our best work across different industries and platforms
          </p>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <p>Loading portfolio...</p>
          </div>
        ) : (
          <>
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

            <div className="text-center mt-12">
              <button
                onClick={() => {
                  const element = document.getElementById('portfolio');
                  if (element) element.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-8 py-3 bg-gradient-to-r from-red-600 to-pink-600 text-white font-bold rounded-lg hover:shadow-lg transition-all"
              >
                View All Projects
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
};
