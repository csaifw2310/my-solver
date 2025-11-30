import { useState } from 'react';
import { useNewsletter } from '../hooks/useApi';
import { validateEmail } from '../utils/helpers';

export const CallToActionSection = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const { subscribe, loading } = useNewsletter();

  const handleSubscribe = async (e) => {
    e.preventDefault();

    if (!email || !validateEmail(email)) {
      setMessage('Please enter a valid email');
      return;
    }

    try {
      await subscribe(email);
      setMessage('✓ Successfully subscribed!');
      setEmail('');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Failed to subscribe');
    }
  };

  return (
    <section className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 text-white section-padding">
      <div className="container-custom text-center">
        <h2 className="text-4xl font-bold mb-4">Ready to Grow Your Business?</h2>
        <p className="text-xl mb-8 max-w-2xl mx-auto text-gray-100">
          Get exclusive insights and strategies delivered to your inbox
        </p>

        <form onSubmit={handleSubscribe} className="flex gap-4 max-w-md mx-auto flex-wrap justify-center">
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="px-6 py-3 rounded-lg text-gray-900 flex-1 min-w-[200px] focus:outline-none focus:ring-2 focus:ring-yellow-400"
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading}
            className="px-8 py-3 bg-yellow-400 text-gray-900 font-bold rounded-lg hover:bg-yellow-300 transition-all disabled:opacity-50"
          >
            {loading ? 'Subscribing...' : 'Subscribe'}
          </button>
        </form>

        {message && (
          <p className={`mt-4 text-sm ${message.includes('✓') ? 'text-green-300' : 'text-red-300'}`}>
            {message}
          </p>
        )}
      </div>
    </section>
  );
};
