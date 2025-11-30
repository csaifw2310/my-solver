import { Button } from '../components/Button';

export const HeroSection = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 text-white section-padding">
      <div className="container-custom text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 slide-in-up">
          Grow Your Business With SOLVER
        </h1>
        <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto fade-in text-gray-100">
          Cutting-edge digital marketing strategies to elevate your brand and drive real results
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <button
            onClick={() => scrollToSection('services')}
            className="px-8 py-3 bg-yellow-400 text-gray-900 font-bold rounded-lg hover:bg-yellow-300 transition-all"
          >
            Explore Services
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className="px-8 py-3 border-2 border-white text-white font-bold rounded-lg hover:bg-white hover:text-red-600 transition-all"
          >
            Get In Touch
          </button>
        </div>
      </div>
    </section>
  );
};
