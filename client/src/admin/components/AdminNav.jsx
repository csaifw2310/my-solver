import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

const AdminNav = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('solver_admin_token');
    navigate('/admin/login');
  };

  return (
    <nav className="bg-white shadow">
      <div className="container-custom flex items-center justify-between py-4">
        <div className="flex items-center gap-6">
          <div className="font-bold text-xl">SOLVER Admin</div>
          <NavLink to="/admin/services" className={({isActive})=> isActive? 'text-purple-600 font-semibold':'text-gray-600'}>Services</NavLink>
          <NavLink to="/admin/portfolio" className={({isActive})=> isActive? 'text-purple-600 font-semibold':'text-gray-600'}>Portfolio</NavLink>
          <NavLink to="/admin/testimonials" className={({isActive})=> isActive? 'text-purple-600 font-semibold':'text-gray-600'}>Testimonials</NavLink>
          <NavLink to="/admin/contacts" className={({isActive})=> isActive? 'text-purple-600 font-semibold':'text-gray-600'}>Contacts</NavLink>
          <NavLink to="/admin/newsletter" className={({isActive})=> isActive? 'text-purple-600 font-semibold':'text-gray-600'}>Newsletter</NavLink>
        </div>
        <div>
          <button onClick={handleLogout} className="px-4 py-2 bg-red-500 text-white rounded">Logout</button>
        </div>
      </div>
    </nav>
  );
};

export default AdminNav;
