import React, { useEffect, useState } from 'react';
import { getContacts, deleteContact } from '../../api/adminApi';

const ContactsAdmin = () => {
  const [items, setItems] = useState([]);

  const load = async ()=>{ try{ const data = await getContacts(); setItems(data);}catch(e){console.error(e);} };
  useEffect(()=>{ load(); }, []);

  const handleDelete = async (id)=>{ if(!confirm('Delete contact?')) return; try{ await deleteContact(id); load(); }catch(e){alert('Delete failed')} };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Contacts</h2>
      <div className="bg-white p-6 rounded shadow">
        <ul className="space-y-3">
          {items.map(it=> (
            <li key={it._id} className="p-3 border rounded flex justify-between">
              <div>
                <div className="font-bold">{it.name} &lt;{it.email}&gt;</div>
                <div className="text-sm text-gray-600">{it.subject}</div>
                <div className="text-sm mt-2">{it.message}</div>
              </div>
              <div>
                <button onClick={()=>handleDelete(it._id)} className="px-3 py-1 bg-red-500 text-white rounded">Delete</button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ContactsAdmin;
