// src/pages/LoginPage.jsx
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function LoginPage() {
  const { login } = useAuth();
  const nav = useNavigate();

  const [show, setShow] = useState(false);
  const [form, setForm] = useState({ email: '', password: '', role: 'developer' });
  const [err, setErr] = useState('');

  const onSubmit = async (e) => {
    e.preventDefault(); setErr('');
    try {
      const user = await login(form);
      if (user.role === 'developer') nav('/dev-landing');
      else if (user.role === 'tester') nav('/tester-landing');
      else nav('/');
    } catch (e2) {
      setErr(e2.message || 'Login failed');
    }
  };

  return (
    <div className="flex items-center justify-center py-24 px-6">
      <form onSubmit={onSubmit} className="card-base w-full max-w-md space-y-6">
        <h2 className="text-2xl font-bold text-center">Log in to your account</h2>
        {err && <div className="p-2 text-sm bg-rose-50 border border-rose-200 rounded text-rose-700">{err}</div>}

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
              placeholder="••••••••"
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

        <button className="btn-primary w-full">Log in</button>

        <p className="text-center text-sm">
          Don’t have an account? <Link to="/signup" className="text-brand-600 hover:underline">Sign Up</Link>
        </p>
      </form>
    </div>
  );
}