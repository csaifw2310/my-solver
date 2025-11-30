import React, { useEffect, useState } from 'react';
import { getPortfolio, createPortfolio, deletePortfolio } from '../../api/adminApi';

const PortfolioAdmin = () => {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ title: '', description: '', image: '', link: '', category: '', year: new Date().getFullYear() });

  const load = async () => {
    try {
      const data = await getPortfolio();
      setItems(data);
    } catch (err) { console.error(err); }
  };

  useEffect(()=>{ load(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await createPortfolio(form);
      setForm({ title: '', description: '', image: '', link: '', category: '', year: new Date().getFullYear() });
      load();
    } catch (err) { alert(err.response?.data?.message || 'Failed'); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete project?')) return;
    try { await deletePortfolio(id); load(); } catch (err) { alert('Delete failed'); }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Portfolio</h2>
      <div className="grid md:grid-cols-2 gap-6">
        <form onSubmit={handleCreate} className="bg-white p-6 rounded shadow">
          <input className="w-full mb-2 p-2 border" placeholder="Title" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} />
          <input className="w-full mb-2 p-2 border" placeholder="Image URL" value={form.image} onChange={e=>setForm({...form,image:e.target.value})} />
          <input className="w-full mb-2 p-2 border" placeholder="Project Link" value={form.link} onChange={e=>setForm({...form,link:e.target.value})} />
          <input className="w-full mb-2 p-2 border" placeholder="Category" value={form.category} onChange={e=>setForm({...form,category:e.target.value})} />
          <input className="w-full mb-2 p-2 border" placeholder="Year" value={form.year} onChange={e=>setForm({...form,year:e.target.value})} />
          <textarea className="w-full mb-2 p-2 border" placeholder="Description" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} />
          <button className="px-4 py-2 bg-yellow-400 rounded">Create</button>
        </form>

        <div className="bg-white p-6 rounded shadow">
          <h3 className="font-semibold mb-4">Projects</h3>
          <ul className="space-y-3">
            {items.map(it=> (
              <li key={it._id} className="flex justify-between items-start p-3 border rounded">
                <div>
                  <div className="font-bold">{it.title} ({it.year})</div>
                  <div className="text-sm text-gray-600">{it.category}</div>
                </div>
                <div>
                  <button onClick={()=>handleDelete(it._id)} className="px-3 py-1 bg-red-500 text-white rounded">Delete</button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default PortfolioAdmin;
