import { useEffect, useState } from 'react';
import { TestimonialCard } from '../components/Card';
import { useTestimonials } from '../hooks/useApi';

export const TestimonialsSection = () => {
  const { getTestimonials, loading } = useTestimonials();
  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const data = await getTestimonials(true); // Get featured testimonials
        setTestimonials(data);
      } catch (error) {
        console.error('Failed to load testimonials:', error);
      }
    };
    fetchTestimonials();
  }, [getTestimonials]);

  return (
    <section className="bg-gradient-to-b from-purple-50 to-pink-50 section-padding">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 bg-clip-text text-transparent">
            Client Testimonials
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Hear from our satisfied clients about their experience working with SOLVER
          </p>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <p>Loading testimonials...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <TestimonialCard
                key={testimonial._id}
                name={testimonial.name}
                designation={testimonial.designation}
                company={testimonial.company}
                message={testimonial.message}
                image={testimonial.image}
                rating={testimonial.rating}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
