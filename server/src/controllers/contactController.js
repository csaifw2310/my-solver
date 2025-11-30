import Contact from '../models/Contact.js';
import { sendEmail } from '../config/email.js';

export const createContact = async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    // Validation
    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields',
      });
    }

    // Check for existing message within 5 minutes (spam prevention)
    const recentContact = await Contact.findOne({
      email,
      createdAt: { $gte: new Date(Date.now() - 5 * 60 * 1000) },
    });

    if (recentContact) {
      return res.status(429).json({
        success: false,
        message: 'Please wait before sending another message',
      });
    }

    const contact = await Contact.create({
      name,
      email,
      phone,
      subject,
      message,
    });

    // Send email notification to admin
    const adminEmailContent = `
      <h2>New Contact Message from SOLVER Website</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
      <p><strong>Subject:</strong> ${subject}</p>
      <p><strong>Message:</strong></p>
      <p>${message}</p>
      <p><small>Received on: ${new Date().toLocaleString()}</small></p>
    `;

    // Send confirmation email to user
    const userEmailContent = `
      <h2>Thank you for contacting SOLVER</h2>
      <p>Hi ${name},</p>
      <p>We've received your message and will get back to you shortly.</p>
      <p>Your message: ${subject}</p>
      <p>Best regards,<br>SOLVER Team</p>
    `;

    try {
      await Promise.all([
        sendEmail(process.env.EMAIL_USER, `New Contact: ${subject}`, adminEmailContent),
        sendEmail(email, 'We received your message - SOLVER', userEmailContent),
      ]);
    } catch (emailError) {
      console.warn('Email sending failed, but contact saved:', emailError.message);
    }

    res.status(201).json({
      success: true,
      message: 'Message sent successfully. We will contact you soon!',
      data: contact,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: contacts.length,
      data: contacts,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getContactById = async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contact not found',
      });
    }

    // Mark as read
    if (!contact.isRead) {
      contact.isRead = true;
      contact.status = 'read';
      await contact.save();
    }

    res.status(200).json({
      success: true,
      data: contact,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const deleteContact = async (req, res) => {
  try {
    const contact = await Contact.findByIdAndDelete(req.params.id);

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contact not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Contact deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
