// src/pages/ProfilePage.jsx
import { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';

export default function ProfilePage() {
  const { user, updateProfile } = useAuth();
  const [form, setForm] = useState({ name: user?.name || '', role: user?.role || 'developer' });
  const [msg, setMsg] = useState('');

  if (!user) return null;

  const onSave = async (e) => {
    e.preventDefault();
    await updateProfile({ name: form.name, role: form.role });
    setMsg('Profile updated!');
    setTimeout(() => setMsg(''), 1500);
  };

  return (
    <main className="mx-auto max-w-3xl px-6 py-16 space-y-6">
      <h1 className="text-3xl font-bold text-slate-500">Profile</h1>

      <form onSubmit={onSave} className="card-base space-y-4">
        {msg && <div className="p-2 text-sm bg-emerald-50 border border-emerald-200 rounded text-emerald-700">{msg}</div>}

        <div className="mb-1 font-medium">Email</div>
        <div className="w-full rounded border border-slate-300 px-3 py-2">{user.email}</div>

        <label className="block">
          <span className="block mb-1 font-medium">Display name</span>
          <input
            value={form.name}
            onChange={(e)=>setForm(f=>({...f, name:e.target.value}))}
            className="w-full rounded border border-slate-300 px-3 py-2"
          />
        </label>

        <label className="block">
  <span className="block mb-1 font-medium">Role</span>
  <select
    value={form.role}
    onChange={(e)=>setForm(f=>({...f, role:e.target.value}))}
    className="w-full rounded border border-slate-300 px-3 py-2focus:outline-none focus:ring-2 focus:ring-brand-500"
  >
    <option className="text-slate-900" value="developer">Developer</option>
    <option className="text-slate-900" value="tester">Tester</option>
    <option className="text-slate-900" value="admin">Admin</option>
  </select>
</label>


        <div className="flex justify-end">
          <button className="btn-primary">Save changes</button>
        </div>
      </form>
    </main>
  );
}