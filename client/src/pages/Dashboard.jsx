import { useMemo } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import useFetchTasks from '../hooks/useFetchTasks.jsx';
import Card from '../components/Card.jsx';
import Loader from '../components/Loader.jsx';

const Dashboard = () => {
  const { user } = useAuth();
  const { tasks, loading, error } = useFetchTasks({});

  const stats = useMemo(() => {
    const completed = tasks.filter((task) => task.status === 'Completed').length;
    const pending = tasks.filter((task) => task.status === 'Pending').length;
    const inProgress = tasks.filter((task) => task.status === 'In Progress').length;
    return {
      total: tasks.length,
      completed,
      pending,
      inProgress,
    };
  }, [tasks]);

  return (
    <div className="space-y-8 py-8">
      <div className="space-y-3 rounded-[2rem] border border-white/10 bg-slate-900/90 p-8 shadow-glass backdrop-blur-xl">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Dashboard</p>
        <h1 className="text-3xl font-semibold text-white">Hello, {user?.name}</h1>
        <p className="max-w-2xl text-slate-400">
          View summary cards, track your task progress, and manage priorities from one place.
        </p>
      </div>

      {loading ? (
        <Loader />
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          <Card className="bg-gradient-to-br from-cyan-500/10 via-white/5 to-slate-900/90">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-200">Total Tasks</p>
            <p className="mt-4 text-5xl font-semibold text-white">{stats.total}</p>
          </Card>
          <Card className="bg-gradient-to-br from-emerald-500/10 via-white/5 to-slate-900/90">
            <p className="text-sm uppercase tracking-[0.3em] text-emerald-200">Completed</p>
            <p className="mt-4 text-5xl font-semibold text-white">{stats.completed}</p>
          </Card>
          <Card className="bg-gradient-to-br from-amber-400/10 via-white/5 to-slate-900/90">
            <p className="text-sm uppercase tracking-[0.3em] text-amber-200">Pending</p>
            <p className="mt-4 text-5xl font-semibold text-white">{stats.pending}</p>
          </Card>
          <Card className="bg-gradient-to-br from-violet-500/10 via-white/5 to-slate-900/90">
            <p className="text-sm uppercase tracking-[0.3em] text-violet-200">In Progress</p>
            <p className="mt-4 text-5xl font-semibold text-white">{stats.inProgress}</p>
          </Card>
        </div>
      )}

      {error && (
        <div className="rounded-3xl border border-rose-500/20 bg-rose-500/10 p-5 text-rose-100">{error}</div>
      )}
    </div>
  );
};

export default Dashboard;
