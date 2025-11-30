import { useState } from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { useContact } from '../hooks/useApi';
import { validateEmail, validatePhone } from '../utils/helpers';

export const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');
  const { submitContact, loading } = useContact();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (formData.phone && !validatePhone(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      await submitContact(formData);
      setSuccessMessage('✓ Message sent successfully! We\'ll get back to you soon.');
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
      });
      setTimeout(() => setSuccessMessage(''), 5000);
    } catch (error) {
      setErrors({
        submit: error.response?.data?.message || 'Failed to send message. Please try again.',
      });
    }
  };

  return (
    <>
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 text-white py-16 mb-12">
        <div className="container-custom text-center">
          <h2 className="text-5xl font-bold mb-4">Get In Touch</h2>
          <p className="text-xl max-w-2xl mx-auto">
            Let's discuss how we can help grow your business
          </p>
        </div>
      </div>

      <div className="container-custom grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        {/* Contact Info Cards */}
        <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
          <div className="flex items-center gap-4 mb-4">
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-3 rounded-full">
              <Mail className="text-white" size={24} />
            </div>
            <div>
              <h3 className="font-bold text-lg">Email</h3>
              <a href="mailto:hello@solver.com" className="text-pink-600 hover:text-pink-700">
                hello@solver.com
              </a>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
          <div className="flex items-center gap-4 mb-4">
            <div className="bg-gradient-to-r from-pink-600 to-red-600 p-3 rounded-full">
              <Phone className="text-white" size={24} />
            </div>
            <div>
              <h3 className="font-bold text-lg">Phone</h3>
              <a href="tel:+15551234567" className="text-red-600 hover:text-red-700">
                +1 (555) 123-4567
              </a>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
          <div className="flex items-center gap-4 mb-4">
            <div className="bg-gradient-to-r from-red-600 to-purple-600 p-3 rounded-full">
              <MapPin className="text-white" size={24} />
            </div>
            <div>
              <h3 className="font-bold text-lg">Location</h3>
              <p className="text-gray-600">
                San Francisco, CA
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Form */}
      <div className="container-custom max-w-2xl mb-12">
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-lg p-8">
          {successMessage && (
            <div className="mb-6 p-4 bg-green-100 text-green-700 rounded-lg">
              {successMessage}
            </div>
          )}

          {errors.submit && (
            <div className="mb-6 p-4 bg-red-100 text-red-700 rounded-lg">
              {errors.submit}
            </div>
          )}

          <div className="mb-6">
            <label className="block text-gray-700 font-semibold mb-2">Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                errors.name ? 'border-red-500 ring-red-500' : 'border-gray-300 focus:ring-pink-500'
              }`}
              placeholder="Your name"
              disabled={loading}
            />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
          </div>

          <div className="mb-6">
            <label className="block text-gray-700 font-semibold mb-2">Email *</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                errors.email ? 'border-red-500 ring-red-500' : 'border-gray-300 focus:ring-pink-500'
              }`}
              placeholder="your@email.com"
              disabled={loading}
            />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
          </div>

          <div className="mb-6">
            <label className="block text-gray-700 font-semibold mb-2">Phone</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                errors.phone ? 'border-red-500 ring-red-500' : 'border-gray-300 focus:ring-pink-500'
              }`}
              placeholder="+1 (555) 123-4567"
              disabled={loading}
            />
            {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
          </div>

          <div className="mb-6">
            <label className="block text-gray-700 font-semibold mb-2">Subject *</label>
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                errors.subject ? 'border-red-500 ring-red-500' : 'border-gray-300 focus:ring-pink-500'
              }`}
              placeholder="What is this about?"
              disabled={loading}
            />
            {errors.subject && <p className="text-red-500 text-sm mt-1">{errors.subject}</p>}
          </div>

          <div className="mb-6">
            <label className="block text-gray-700 font-semibold mb-2">Message *</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows="6"
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 resize-none ${
                errors.message ? 'border-red-500 ring-red-500' : 'border-gray-300 focus:ring-pink-500'
              }`}
              placeholder="Tell us more about your project..."
              disabled={loading}
            />
            {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 text-white font-bold py-3 rounded-lg hover:shadow-lg transition-all disabled:opacity-50"
          >
            {loading ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      </div>
    </>
  );
};
