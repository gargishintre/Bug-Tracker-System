// src/components/NavBar.jsx
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function NavBar() {
  const { user, logout } = useAuth();
  const nav = useNavigate();

  const onLogout = () => { logout(); nav('/login'); };

  const linkBase = 'text-white/90 hover:text-white';
  const RoleBadge = ({ role }) => (
    <span className="ms-2 inline-flex items-center rounded-full bg-white/20 px-2 py-0.5 text-xs font-medium text-white ring-1 ring-white/30">
      {role}
    </span>
  );

  return (
    <header className="sticky top-0 z-30 bg-white/80 dark:bg-slate-900/70 backdrop-blur border-b border-slate-200 dark:border-slate-700">
      <div className="mx-auto max-w-7xl px-6 flex items-center justify-between h-16">
        <Link to="/" className="text-lg font-bold text-white">
          BugTracker
        </Link>

        {/* Desktop */}
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <NavLink to="/" className={linkBase}>Home</NavLink>

          {!user && (
            <>
              <NavLink to="/login" className={linkBase}>Login</NavLink>
              <NavLink to="/signup" className="inline-flex items-center rounded-md bg-white text-brand-700 px-3 py-1.5 font-medium shadow-sm hover:bg-white/90">
                Sign Up
              </NavLink>
            </>
          )}

          {user && (
            <>
              {user.role === 'developer' && <NavLink to="/dev-landing" className={linkBase}>Developer</NavLink>}
              {user.role === 'tester'   && <NavLink to="/tester-landing" className={linkBase}>Tester</NavLink>}
              <NavLink to="/profile" className={linkBase}>Profile</NavLink>

              <div className="flex items-center">
                <span className="text-white/90">{user.name || user.email}</span>
                <RoleBadge role={String(user.role).toLowerCase()} />
              </div>

              <button
                onClick={onLogout}
                className="inline-flex items-center rounded-md border border-white/30 px-3 py-1.5 text-white/90 hover:bg-white/10"
              >
                Logout
              </button>
            </>
          )}
        </nav>

        {/* Mobile burger */}
        <input id="menu" type="checkbox" className="peer hidden" />
        <label htmlFor="menu" className="md:hidden cursor-pointer p-2">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth="2"
            viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round"
            d="M4 6h16M4 12h16M4 18h16" /></svg>
        </label>

        {/* Mobile panel */}
        <div className="peer-checked:flex hidden flex-col gap-4 absolute top-14 inset-x-0 bg-brand-700/95 p-6 md:hidden border-t border-white/10">
          <NavLink to="/" className="text-white">Home</NavLink>
          {!user && (
            <>
              <NavLink to="/login" className="text-white">Login</NavLink>
              <NavLink to="/signup" className="inline-block text-brand-700 bg-white rounded-md px-3 py-1.5 text-center">Sign Up</NavLink>
            </>
          )}
          {user && (
            <>
              {user.role === 'developer' && <NavLink to="/dev-landing" className="text-white">Developer</NavLink>}
              {user.role === 'tester'   && <NavLink to="/tester-landing" className="text-white">Tester</NavLink>}
              <NavLink to="/profile" className="text-white">Profile</NavLink>
              <button onClick={onLogout} className="inline-block border border-white/30 rounded-md px-3 py-1.5 text-white">Logout</button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}