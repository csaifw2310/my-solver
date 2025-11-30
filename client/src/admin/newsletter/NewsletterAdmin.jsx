import React, { useEffect, useState } from 'react';
import { getSubscribers } from '../../api/adminApi';

const NewsletterAdmin = () => {
  const [subs, setSubs] = useState([]);

  const load = async ()=>{ try{ const data = await getSubscribers(); setSubs(data); }catch(e){console.error(e);} };
  useEffect(()=>{ load(); }, []);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Newsletter Subscribers</h2>
      <div className="bg-white p-6 rounded shadow">
        <ul className="space-y-3">
          {subs.map(s=> (
            <li key={s._id} className="flex justify-between items-center p-3 border rounded">
              <div>{s.email}</div>
              <div className="text-sm text-gray-500">{new Date(s.subscribedAt).toLocaleString()}</div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default NewsletterAdmin;
