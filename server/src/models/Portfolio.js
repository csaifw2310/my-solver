import mongoose from 'mongoose';

const portfolioSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Project title is required'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Project description is required'],
    },
    image: {
      type: String,
      required: [true, 'Project image is required'],
    },
    link: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      enum: ['web', 'mobile', 'branding', 'marketing', 'design'],
      required: true,
    },
    client: {
      type: String,
      trim: true,
    },
    technologies: [
      {
        type: String,
      },
    ],
    year: {
      type: Number,
      required: true,
    },
    featured: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

const Portfolio = mongoose.model('Portfolio', portfolioSchema);

export default Portfolio;
