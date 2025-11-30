import { Mail, Phone, MapPin } from 'lucide-react';

export const Footer = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gradient-to-r from-gray-900 via-purple-900 to-gray-900 text-white section-padding">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company */}
          <div>
            <h3 className="text-xl font-bold mb-4 bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
              SOLVER
            </h3>
            <p className="text-gray-300">
              Transform your business with cutting-edge digital marketing solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => scrollToSection('home')}
                  className="text-gray-300 hover:text-pink-400 transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('services')}
                  className="text-gray-300 hover:text-pink-400 transition-colors"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('portfolio')}
                  className="text-gray-300 hover:text-pink-400 transition-colors"
                >
                  Portfolio
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="text-gray-300 hover:text-pink-400 transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-4">Services</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <button
                  onClick={() => scrollToSection('services')}
                  className="text-gray-300 hover:text-pink-400 transition-colors w-full text-left"
                  aria-label="Scroll to Services - Digital Marketing"
                >
                  Digital Marketing
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('services')}
                  className="text-gray-300 hover:text-pink-400 transition-colors w-full text-left"
                  aria-label="Scroll to Services - SEO Optimization"
                >
                  SEO Optimization
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('services')}
                  className="text-gray-300 hover:text-pink-400 transition-colors w-full text-left"
                  aria-label="Scroll to Services - Social Media"
                >
                  Social Media
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('services')}
                  className="text-gray-300 hover:text-pink-400 transition-colors w-full text-left"
                  aria-label="Scroll to Services - Web Development"
                >
                  Web Development
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold mb-4">Contact</h4>
            <div className="space-y-3 text-gray-300">
              <div className="flex items-center gap-2 hover:text-pink-400 transition-colors">
                <Mail size={20} />
                <a
                  href="mailto:hello@solver.com"
                  className="underline text-gray-300 hover:text-pink-400"
                  aria-label="Send email to hello@solver.com"
                >
                  hello@solver.com
                </a>
              </div>
              <div className="flex items-center gap-2 hover:text-pink-400 transition-colors">
                <Phone size={20} />
                <a
                  href="tel:+15551234567"
                  className="text-gray-300 hover:text-pink-400"
                  aria-label="Call +1 (555) 123-4567"
                >
                  +1 (555) 123-4567
                </a>
              </div>
              <div className="flex items-center gap-2 hover:text-pink-400 transition-colors">
                <MapPin size={20} />
                <a
                  href="https://www.google.com/maps/search/San+Francisco,+CA"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-gray-300 hover:text-pink-400"
                  aria-label="Open San Francisco location in Google Maps"
                >
                  San Francisco, CA
                </a>
              </div>
            </div>
          </div>
        </div>

        <hr className="border-purple-700 mb-6" />

        <div className="flex justify-between items-center">
          <p className="text-gray-400">
            &copy; 2024 SOLVER. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-300 hover:text-pink-400 transition-colors">
              Privacy
            </a>
            <a href="#" className="text-gray-300 hover:text-pink-400 transition-colors">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
