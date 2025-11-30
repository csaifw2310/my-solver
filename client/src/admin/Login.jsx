import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authLogin } from '../api/adminApi';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const data = await authLogin(email, password);
      if (data && data.token) {
        localStorage.setItem('solver_admin_token', data.token);
        navigate('/admin/dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-purple-600 via-pink-600 to-red-600">
      <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">Admin Login</h2>
        {error && <div className="text-red-500 mb-4">{error}</div>}
        <form onSubmit={handleSubmit}>
          <label className="block mb-2 font-semibold">Email</label>
          <input value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-3 py-2 border rounded mb-4" />
          <label className="block mb-2 font-semibold">Password</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-3 py-2 border rounded mb-4" />
          <button type="submit" className="w-full bg-yellow-400 text-gray-900 font-bold py-2 rounded">Login</button>
        </form>
      </div>
    </div>
  );
};

export default Login;
