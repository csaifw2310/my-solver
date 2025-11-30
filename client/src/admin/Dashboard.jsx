import React from 'react';
import { Routes, Route, Link, Navigate } from 'react-router-dom';
import AdminNav from './components/AdminNav.jsx';
import ServicesAdmin from './services/ServicesAdmin.jsx';
import PortfolioAdmin from './portfolio/PortfolioAdmin.jsx';
import TestimonialsAdmin from './testimonials/TestimonialsAdmin.jsx';
import ContactsAdmin from './contacts/ContactsAdmin.jsx';
import NewsletterAdmin from './newsletter/NewsletterAdmin.jsx';

const Dashboard = () => {
  // Basic auth guard: if no token, redirect to login
  const token = localStorage.getItem('solver_admin_token');
  if (!token) return <Navigate to="/admin/login" replace />;

  return (
    <div className="min-h-screen bg-gray-50">
      <AdminNav />
      <div className="container-custom py-8">
        <Routes>
          <Route path="dashboard" element={<ServicesAdmin />} />
          <Route path="services" element={<ServicesAdmin />} />
          <Route path="portfolio" element={<PortfolioAdmin />} />
          <Route path="testimonials" element={<TestimonialsAdmin />} />
          <Route path="contacts" element={<ContactsAdmin />} />
          <Route path="newsletter" element={<NewsletterAdmin />} />
          <Route path="/" element={<Navigate to="/admin/dashboard" replace />} />
        </Routes>
      </div>
    </div>
  );
};

export default Dashboard;
