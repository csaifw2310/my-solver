import React, { useEffect, useState } from 'react';
import { getTestimonials, createTestimonial, deleteTestimonial } from '../../api/adminApi';

const TestimonialsAdmin = () => {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ name: '', designation: '', company: '', message: '', rating: 5 });

  const load = async ()=>{ try{ const data = await getTestimonials(); setItems(data);}catch(e){console.error(e);} };
  useEffect(()=>{ load(); }, []);

  const handleCreate = async (e)=>{
    e.preventDefault();
    try{ await createTestimonial(form); setForm({ name: '', designation: '', company: '', message: '', rating: 5 }); load(); }catch(err){ alert('Create failed'); }
  };

  const handleDelete = async (id)=>{ if(!confirm('Delete testimonial?')) return; try{ await deleteTestimonial(id); load(); }catch(e){alert('Delete failed')} };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Testimonials</h2>
      <div className="grid md:grid-cols-2 gap-6">
        <form onSubmit={handleCreate} className="bg-white p-6 rounded shadow">
          <input className="w-full mb-2 p-2 border" placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
          <input className="w-full mb-2 p-2 border" placeholder="Designation" value={form.designation} onChange={e=>setForm({...form,designation:e.target.value})} />
          <input className="w-full mb-2 p-2 border" placeholder="Company" value={form.company} onChange={e=>setForm({...form,company:e.target.value})} />
          <textarea className="w-full mb-2 p-2 border" placeholder="Message" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} />
          <input type="number" min="1" max="5" className="w-full mb-2 p-2 border" value={form.rating} onChange={e=>setForm({...form,rating:e.target.value})} />
          <button className="px-4 py-2 bg-yellow-400 rounded">Create</button>
        </form>

        <div className="bg-white p-6 rounded shadow">
          <h3 className="font-semibold mb-4">Existing</h3>
          <ul className="space-y-3">
            {items.map(it=> (
              <li key={it._id} className="flex justify-between items-start p-3 border rounded">
                <div>
                  <div className="font-bold">{it.name} ({it.rating}★)</div>
                  <div className="text-sm text-gray-600">{it.company} - {it.designation}</div>
                  <div className="text-sm">{it.message}</div>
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

export default TestimonialsAdmin;
