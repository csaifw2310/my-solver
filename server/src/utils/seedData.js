import dotenv from 'dotenv';
import connectDB from '../config/database.js';
import Service from '../models/Service.js';
import Portfolio from '../models/Portfolio.js';
import Testimonial from '../models/Testimonial.js';

dotenv.config();

const seedData = async () => {
  try {
    await connectDB();

    // Clear existing data
    await Service.deleteMany({});
    await Portfolio.deleteMany({});
    await Testimonial.deleteMany({});

    // Seed Services
    const services = await Service.insertMany([
      {
        title: 'Digital Marketing Strategy',
        description:
          'Comprehensive digital marketing strategy tailored to your business goals',
        shortDescription: 'Strategic planning for online growth',
        icon: '📊',
        pricing: 'From $2,000/month',
        features: ['Market Research', 'Competitor Analysis', 'Audience Targeting', 'Campaign Planning'],
        category: 'strategy',
      },
      {
        title: 'SEO Optimization',
        description:
          'Boost your website visibility with our proven SEO strategies and techniques',
        shortDescription: 'Search engine optimization',
        icon: '🔍',
        pricing: 'From $1,500/month',
        features: ['On-Page SEO', 'Technical SEO', 'Link Building', 'Content Optimization'],
        category: 'digital',
      },
      {
        title: 'Social Media Management',
        description: 'Manage and grow your social media presence across all platforms',
        shortDescription: 'Social media growth',
        icon: '📱',
        pricing: 'From $1,000/month',
        features: ['Content Creation', 'Community Management', 'Analytics', 'Paid Ads'],
        category: 'marketing',
      },
      {
        title: 'Brand Development',
        description: 'Create a strong brand identity that resonates with your target audience',
        shortDescription: 'Build your brand',
        icon: '🎨',
        pricing: 'From $3,000',
        features: ['Logo Design', 'Brand Guidelines', 'Visual Identity', 'Brand Strategy'],
        category: 'branding',
      },
      {
        title: 'Web Development',
        description: 'Custom websites built with modern technologies and best practices',
        shortDescription: 'Professional web solutions',
        icon: '💻',
        pricing: 'From $5,000',
        features: ['Responsive Design', 'Performance', 'SEO Ready', 'User Experience'],
        category: 'development',
      },
      {
        title: 'Content Marketing',
        description: 'Engaging content that drives traffic and converts visitors to customers',
        shortDescription: 'Content that converts',
        icon: '✍️',
        pricing: 'From $1,200/month',
        features: ['Blog Writing', 'Video Content', 'Infographics', 'Email Campaigns'],
        category: 'marketing',
      },
    ]);

    // Seed Portfolio
    const portfolio = await Portfolio.insertMany([
      {
        title: 'E-Commerce Platform Redesign',
        description:
          'Complete redesign of e-commerce platform resulting in 45% increase in conversion rates',
        image: 'https://via.placeholder.com/400x300?text=Ecommerce+Platform',
        link: 'https://example.com/project1',
        category: 'web',
        client: 'TechStore Inc.',
        technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
        year: 2024,
        featured: true,
      },
      {
        title: 'Mobile App Development',
        description: 'Native mobile app for fitness tracking with social features',
        image: 'https://via.placeholder.com/400x300?text=Mobile+App',
        link: 'https://example.com/project2',
        category: 'mobile',
        client: 'FitLife Inc.',
        technologies: ['React Native', 'Firebase', 'Redux'],
        year: 2024,
        featured: true,
      },
      {
        title: 'Brand Identity Development',
        description: 'Complete brand identity including logo, colors, and guidelines',
        image: 'https://via.placeholder.com/400x300?text=Brand+Identity',
        link: 'https://example.com/project3',
        category: 'branding',
        client: 'Creative Agency',
        technologies: ['Adobe Creative Suite', 'Figma'],
        year: 2023,
        featured: true,
      },
      {
        title: 'Digital Marketing Campaign',
        description: 'Multi-channel marketing campaign generating $500K in revenue',
        image: 'https://via.placeholder.com/400x300?text=Marketing+Campaign',
        link: 'https://example.com/project4',
        category: 'marketing',
        client: 'Global Retail Co.',
        technologies: ['Google Ads', 'Facebook Ads', 'Analytics'],
        year: 2023,
        featured: false,
      },
      {
        title: 'UI/UX Design System',
        description: 'Comprehensive design system for enterprise application',
        image: 'https://via.placeholder.com/400x300?text=Design+System',
        link: 'https://example.com/project5',
        category: 'design',
        client: 'Enterprise Solutions',
        technologies: ['Figma', 'Design Systems'],
        year: 2023,
        featured: false,
      },
      {
        title: 'SaaS Landing Page',
        description: 'High-converting landing page for SaaS platform',
        image: 'https://via.placeholder.com/400x300?text=SaaS+Landing',
        link: 'https://example.com/project6',
        category: 'web',
        client: 'SaaS Startup',
        technologies: ['Next.js', 'TailwindCSS', 'Vercel'],
        year: 2023,
        featured: false,
      },
    ]);

    // Seed Testimonials
    const testimonials = await Testimonial.insertMany([
      {
        name: 'Sarah Johnson',
        designation: 'CEO',
        company: 'TechStore Inc.',
        message:
          'SOLVER transformed our online presence. Our conversion rates increased by 45% within 3 months!',
        image: 'https://via.placeholder.com/100x100?text=Sarah',
        rating: 5,
        featured: true,
      },
      {
        name: 'Michael Chen',
        designation: 'Marketing Director',
        company: 'Global Retail Co.',
        message:
          'Professional, creative, and results-driven. The team delivered beyond our expectations.',
        image: 'https://via.placeholder.com/100x100?text=Michael',
        rating: 5,
        featured: true,
      },
      {
        name: 'Emma Wilson',
        designation: 'Founder',
        company: 'FitLife Inc.',
        message:
          'Working with SOLVER was a game-changer for our startup. Highly recommend their services!',
        image: 'https://via.placeholder.com/100x100?text=Emma',
        rating: 5,
        featured: true,
      },
      {
        name: 'David Rodriguez',
        designation: 'Product Manager',
        company: 'Enterprise Solutions',
        message: 'Excellent design system and implementation. Made our development process seamless.',
        image: 'https://via.placeholder.com/100x100?text=David',
        rating: 4,
        featured: false,
      },
      {
        name: 'Lisa Anderson',
        designation: 'Business Owner',
        company: 'Creative Agency',
        message:
          'Great brand identity work. They understood our vision perfectly and executed flawlessly.',
        image: 'https://via.placeholder.com/100x100?text=Lisa',
        rating: 5,
        featured: false,
      },
    ]);

    console.log(`\n${'='.repeat(50)}`);
    console.log('✓ Database seeded successfully!');
    console.log(`✓ Services: ${services.length}`);
    console.log(`✓ Portfolio Items: ${portfolio.length}`);
    console.log(`✓ Testimonials: ${testimonials.length}`);
    console.log(`${'='.repeat(50)}\n`);

    process.exit(0);
  } catch (error) {
    console.error(`✗ Seeding failed: ${error.message}`);
    process.exit(1);
  }
};

seedData();
