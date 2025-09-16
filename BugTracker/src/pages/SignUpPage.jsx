// src/pages/SignUpPage.jsx
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function SignUpPage() {
  const { signup } = useAuth();
  const nav = useNavigate();

  const [show, setShow] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'developer' });
  const [err, setErr] = useState('');

  const onSubmit = async (e) => {
    e.preventDefault(); setErr('');
    try {
      const user = await signup(form);
      if (user.role === 'developer') nav('/dev-landing');
      else if (user.role === 'tester') nav('/tester-landing');
      else nav('/');
    } catch (e2) {
      setErr(e2.message || 'Sign up failed');
    }
  };

  return (
    <div className="flex items-center justify-center py-24 px-6">
      <form onSubmit={onSubmit} className="card-base w-full max-w-md space-y-6">
        <h2 className="text-2xl font-bold text-center">Create your account</h2>
        {err && <div className="p-2 text-sm bg-rose-50 border border-rose-200 rounded text-rose-700">{err}</div>}

        <label className="block">
          <span className="block mb-1 font-medium">Full name</span>
          <input
            required
            type="text"
            value={form.name}
            onChange={(e)=>setForm(f=>({...f, name:e.target.value}))}
            placeholder="Jane Doe"
            className="w-full rounded border border-slate-300 px-3 py-2"
          />
        </label>

        <label className="block">
          <span className="block mb-1 font-medium">Email</span>
          <input
            required
            type="email"
            value={form.email}
            onChange={(e)=>setForm(f=>({...f, email:e.target.value}))}
            placeholder="you@example.com"
            className="w-full rounded border border-slate-300 px-3 py-2"
          />
        </label>

        <label className="block">
          <span className="block mb-1 font-medium">Password</span>
          <div className="relative">
            <input
              required
              minLength={8}
              type={show ? 'text' : 'password'}
              value={form.password}
              onChange={(e)=>setForm(f=>({...f, password:e.target.value}))}
              placeholder="At least 8 characters"
              className="w-full rounded border border-slate-300 px-3 py-2 pr-10"
            />
            <button type="button" onClick={() => setShow(!show)} className="absolute inset-y-0 right-2 text-sm opacity-70 hover:opacity-100">
              {show ? 'Hide' : 'Show'}
            </button>
          </div>
        </label>

        <label className="block">
          <span className="block mb-1 font-medium">Role</span>
          <select
            value={form.role}
            onChange={(e)=>setForm(f=>({...f, role:e.target.value}))}
            className="w-full rounded border border-slate-300 px-3 py-2"
          >
            <option className="text-slate-900" value="developer">Developer</option>
            <option className="text-slate-900" value="tester">Tester</option>
            <option className="text-slate-900" value="admin">Admin</option>
          </select>
        </label>

        <button className="btn-primary w-full">Sign Up</button>

        <p className="text-center text-sm">
          Already have an account? <Link to="/login" className="text-brand-600 hover:underline">Log in</Link>
        </p>
      </form>
    </div>
  );
}