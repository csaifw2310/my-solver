export const Card = ({ children, className = '', hover = true }) => {
  return (
    <div
      className={`bg-white rounded-lg shadow-md p-6 ${
        hover ? 'hover:shadow-xl hover:scale-105' : ''
      } transition-all duration-300 ${className}`}
    >
      {children}
    </div>
  );
};

export const ServiceCard = ({ icon, title, description, pricing }) => {
  return (
    <Card hover className="text-center">
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-xl font-bold text-secondary mb-3">{title}</h3>
      <p className="text-gray-600 mb-4 min-h-[60px]">{description}</p>
      <p className="text-lg font-bold text-primary">{pricing}</p>
    </Card>
  );
};

export const PortfolioCard = ({ image, title, category, link }) => {
  return (
    <Card hover className="overflow-hidden cursor-pointer group">
      <div className="relative overflow-hidden rounded-lg mb-4 h-48">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 flex items-center justify-center">
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white text-blue-600 px-6 py-2 rounded-lg font-bold opacity-0 group-hover:opacity-100 transition-opacity"
          >
            View Project
          </a>
        </div>
      </div>
      <span className="text-xs font-semibold text-amber-500 uppercase">{category}</span>
      <h3 className="text-lg font-bold text-secondary mt-2">{title}</h3>
    </Card>
  );
};

export const TestimonialCard = ({ name, designation, company, message, image, rating }) => {
  return (
    <Card className="flex flex-col">
      <div className="flex items-center gap-4 mb-4">
        {image && (
          <img
            src={image}
            alt={name}
            className="w-14 h-14 rounded-full object-cover"
          />
        )}
        <div>
          <h4 className="font-bold text-secondary">{name}</h4>
          <p className="text-sm text-gray-600">
            {designation} at {company}
          </p>
        </div>
      </div>
      <div className="flex gap-1 mb-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <span
            key={i}
            className={`text-lg ${i < rating ? 'text-amber-500' : 'text-gray-300'}`}
          >
            ★
          </span>
        ))}
      </div>
      <p className="text-gray-700 italic flex-grow">"{message}"</p>
    </Card>
  );
};
