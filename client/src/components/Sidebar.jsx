import { Link } from 'react-router-dom';

const Sidebar = () => {
  return (
    <aside className="hidden w-64 shrink-0 space-y-4 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-glass backdrop-blur-xl lg:block">
      <div className="space-y-1 text-sm text-slate-300">
        <Link to="/dashboard" className="block rounded-2xl px-4 py-3 transition hover:bg-cyan-500/10 hover:text-white">
          Dashboard
        </Link>
        <Link to="/tasks" className="block rounded-2xl px-4 py-3 transition hover:bg-cyan-500/10 hover:text-white">
          Tasks
        </Link>
        <Link to="/profile" className="block rounded-2xl px-4 py-3 transition hover:bg-cyan-500/10 hover:text-white">
          Profile
        </Link>
      </div>
    </aside>
  );
};

export default Sidebar;
