import { useState, useCallback } from 'react';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1';

export const useApi = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const request = useCallback(async (method, endpoint, data = null) => {
    setLoading(true);
    setError(null);
    try {
      const config = {
        method,
        url: `${API_URL}${endpoint}`,
        headers: {
          'Content-Type': 'application/json',
        },
      };

      if (data) {
        config.data = data;
      }

      const response = await axios(config);
      setLoading(false);
      return response.data;
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message;
      setError(errorMessage);
      setLoading(false);
      throw err;
    }
  }, []);

  return { request, loading, error };
};

export const useServices = () => {
  const { request, loading, error } = useApi();

  const getServices = useCallback(
    async (category = null) => {
      try {
        const query = category ? `?category=${category}` : '';
        const response = await request('GET', `/services${query}`);
        return response.data;
      } catch (err) {
        throw err;
      }
    },
    [request]
  );

  return { getServices, loading, error };
};

export const usePortfolio = () => {
  const { request, loading, error } = useApi();

  const getPortfolio = useCallback(
    async (category = null, featured = false) => {
      try {
        const query = new URLSearchParams();
        if (category) query.append('category', category);
        if (featured) query.append('featured', 'true');
        const response = await request('GET', `/portfolio?${query}`);
        return response.data;
      } catch (err) {
        throw err;
      }
    },
    [request]
  );

  return { getPortfolio, loading, error };
};

export const useTestimonials = () => {
  const { request, loading, error } = useApi();

  const getTestimonials = useCallback(
    async (featured = false) => {
      try {
        const query = featured ? '?featured=true' : '';
        const response = await request('GET', `/testimonials${query}`);
        return response.data;
      } catch (err) {
        throw err;
      }
    },
    [request]
  );

  return { getTestimonials, loading, error };
};

export const useContact = () => {
  const { request, loading, error } = useApi();

  const submitContact = useCallback(
    async (contactData) => {
      try {
        const response = await request('POST', '/contact', contactData);
        return response;
      } catch (err) {
        throw err;
      }
    },
    [request]
  );

  return { submitContact, loading, error };
};

export const useNewsletter = () => {
  const { request, loading, error } = useApi();

  const subscribe = useCallback(
    async (email) => {
      try {
        const response = await request('POST', '/newsletter/subscribe', { email });
        return response;
      } catch (err) {
        throw err;
      }
    },
    [request]
  );

  const unsubscribe = useCallback(
    async (email) => {
      try {
        const response = await request('POST', '/newsletter/unsubscribe', { email });
        return response;
      } catch (err) {
        throw err;
      }
    },
    [request]
  );

  return { subscribe, unsubscribe, loading, error };
};
