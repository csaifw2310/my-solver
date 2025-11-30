import Newsletter from '../models/Newsletter.js';
import { sendEmail } from '../config/email.js';

export const subscribeNewsletter = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: 'Email is required',
      });
    }

    // Check if already subscribed
    const existingSubscriber = await Newsletter.findOne({ email });

    if (existingSubscriber) {
      if (existingSubscriber.isActive) {
        return res.status(409).json({
          success: false,
          message: 'Email already subscribed to newsletter',
        });
      } else {
        // Reactivate subscription
        existingSubscriber.isActive = true;
        await existingSubscriber.save();
        return res.status(200).json({
          success: true,
          message: 'Successfully resubscribed to newsletter',
          data: existingSubscriber,
        });
      }
    }

    const subscriber = await Newsletter.create({ email });

    // Send welcome email
    const welcomeEmail = `
      <h2>Welcome to SOLVER Newsletter!</h2>
      <p>Thank you for subscribing to our newsletter.</p>
      <p>You'll now receive updates about our latest services, portfolio updates, and marketing insights.</p>
      <p>Best regards,<br>SOLVER Team</p>
    `;

    try {
      await sendEmail(email, 'Welcome to SOLVER Newsletter!', welcomeEmail);
    } catch (emailError) {
      console.warn('Welcome email failed, but subscription saved:', emailError.message);
    }

    res.status(201).json({
      success: true,
      message: 'Successfully subscribed to newsletter',
      data: subscriber,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getSubscribers = async (req, res) => {
  try {
    const subscribers = await Newsletter.find({ isActive: true }).sort({
      subscribedAt: -1,
    });

    res.status(200).json({
      success: true,
      count: subscribers.length,
      data: subscribers,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const unsubscribeNewsletter = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: 'Email is required',
      });
    }

    const subscriber = await Newsletter.findOne({ email });

    if (!subscriber) {
      return res.status(404).json({
        success: false,
        message: 'Email not found in subscribers',
      });
    }

    subscriber.isActive = false;
    await subscriber.save();

    res.status(200).json({
      success: true,
      message: 'Successfully unsubscribed from newsletter',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
