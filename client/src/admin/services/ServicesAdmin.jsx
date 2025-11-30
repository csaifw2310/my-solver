import React, { useEffect, useState } from 'react';
import { getServices, createService, deleteService } from '../../api/adminApi';

const ServicesAdmin = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ title: '', description: '', shortDescription: '', icon: '', pricing: '' });
  const [error, setError] = useState('');

  const load = async () => {
    setLoading(true);
    try {
      const data = await getServices();
      setServices(data);
    } catch (err) {
      console.error(err);
    } finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await createService(form);
      setForm({ title: '', description: '', shortDescription: '', icon: '', pricing: '' });
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Create failed');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this service?')) return;
    try {
      await deleteService(id);
      load();
    } catch (err) {
      console.error(err);
      alert('Delete failed');
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Services</h2>
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <form onSubmit={handleCreate} className="bg-white p-6 rounded shadow">
            <h3 className="font-semibold mb-4">Create Service</h3>
            {error && <div className="text-red-500 mb-2">{error}</div>}
            <input className="w-full mb-2 p-2 border" placeholder="Title" value={form.title} onChange={(e)=>setForm({...form,title:e.target.value})} />
            <input className="w-full mb-2 p-2 border" placeholder="Short Description" value={form.shortDescription} onChange={(e)=>setForm({...form,shortDescription:e.target.value})} />
            <input className="w-full mb-2 p-2 border" placeholder="Icon" value={form.icon} onChange={(e)=>setForm({...form,icon:e.target.value})} />
            <input className="w-full mb-2 p-2 border" placeholder="Pricing" value={form.pricing} onChange={(e)=>setForm({...form,pricing:e.target.value})} />
            <textarea className="w-full mb-2 p-2 border" placeholder="Description" value={form.description} onChange={(e)=>setForm({...form,description:e.target.value})} />
            <button className="px-4 py-2 bg-yellow-400 rounded font-bold">Create</button>
          </form>
        </div>

        <div>
          <div className="bg-white p-6 rounded shadow">
            <h3 className="font-semibold mb-4">Existing Services</h3>
            {loading ? <p>Loading...</p> : (
              <ul className="space-y-3">
                {services.map(s => (
                  <li key={s._id} className="flex justify-between items-start p-3 border rounded">
                    <div>
                      <div className="font-bold">{s.title}</div>
                      <div className="text-sm text-gray-600">{s.shortDescription}</div>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={()=>handleDelete(s._id)} className="px-3 py-1 bg-red-500 text-white rounded">Delete</button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicesAdmin;
