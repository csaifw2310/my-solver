import mongoose from 'mongoose';

const serviceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Service title is required'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Service description is required'],
    },
    shortDescription: {
      type: String,
      trim: true,
    },
    icon: {
      type: String,
      required: true,
    },
    pricing: {
      type: String,
      required: true,
    },
    features: [
      {
        type: String,
      },
    ],
    category: {
      type: String,
      enum: ['digital', 'marketing', 'branding', 'strategy', 'development'],
      default: 'marketing',
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

const Service = mongoose.model('Service', serviceSchema);

export default Service;
