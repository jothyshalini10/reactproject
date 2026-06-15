import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-slate-950/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Link to="/dashboard" className="text-xl font-semibold text-cyan-300">
          TaskFlow
        </Link>
        <nav className="flex flex-wrap items-center gap-3 text-sm text-slate-300">
          <Link to="/dashboard" className="transition hover:text-white">
            Dashboard
          </Link>
          <Link to="/tasks" className="transition hover:text-white">
            Tasks
          </Link>
          <Link to="/profile" className="transition hover:text-white">
            Profile
          </Link>
          {user ? (
            <button
              onClick={logout}
              className="rounded-full bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
            >
              Logout
            </button>
          ) : (
            <Link
              to="/login"
              className="rounded-full bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
            >
              Login
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
