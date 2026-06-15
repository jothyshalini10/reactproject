import { useMemo, useState } from 'react';
import api from '../services/api.js';
import useFetchTasks from '../hooks/useFetchTasks.jsx';
import TaskForm from '../components/TaskForm.jsx';
import Loader from '../components/Loader.jsx';
import Card from '../components/Card.jsx';

const Tasks = () => {
  const [query, setQuery] = useState({ search: '', status: '', priority: '', sort: '' });
  const [showForm, setShowForm] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const { tasks, loading, error, fetchTasks } = useFetchTasks(query);

  const handleDelete = async (taskId) => {
    if (!window.confirm('Delete this task?')) return;
    await api.delete(`/tasks/${taskId}`);
    fetchTasks();
  };

  const startEdit = (task) => {
    setSelectedTask(task);
    setShowForm(true);
  };

  const closeForm = () => {
    setSelectedTask(null);
    setShowForm(false);
  };

  const stats = useMemo(() => {
    const completed = tasks.filter((task) => task.status === 'Completed').length;
    const pending = tasks.filter((task) => task.status === 'Pending').length;
    const inProgress = tasks.filter((task) => task.status === 'In Progress').length;
    return { total: tasks.length, completed, pending, inProgress };
  }, [tasks]);

  return (
    <div className="space-y-8 py-8">
      <div className="grid gap-5 lg:grid-cols-[1fr_260px]">
        <div className="space-y-5 rounded-[2rem] border border-white/10 bg-slate-900/90 p-8 shadow-glass backdrop-blur-xl">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Tasks</p>
              <h1 className="text-3xl font-semibold text-white">Manage your workflow</h1>
            </div>
            <button
              onClick={() => setShowForm(true)}
              className="rounded-full bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
            >
              Add Task
            </button>
          </div>

          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            <Card className="bg-slate-950/70">
              <p className="text-sm text-slate-400">Total</p>
              <p className="mt-3 text-3xl font-semibold text-white">{stats.total}</p>
            </Card>
            <Card className="bg-slate-950/70">
              <p className="text-sm text-slate-400">Completed</p>
              <p className="mt-3 text-3xl font-semibold text-white">{stats.completed}</p>
            </Card>
            <Card className="bg-slate-950/70">
              <p className="text-sm text-slate-400">Pending</p>
              <p className="mt-3 text-3xl font-semibold text-white">{stats.pending}</p>
            </Card>
            <Card className="bg-slate-950/70">
              <p className="text-sm text-slate-400">In Progress</p>
              <p className="mt-3 text-3xl font-semibold text-white">{stats.inProgress}</p>
            </Card>
          </div>
        </div>

        <aside className="space-y-5 rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-glass backdrop-blur-xl">
          <h2 className="text-lg font-semibold text-white">Quick Filters</h2>
          <div className="space-y-4">
            <div>
              <label className="mb-2 block text-sm text-slate-400">Search</label>
              <input
                type="text"
                value={query.search}
                onChange={(e) => setQuery({ ...query, search: e.target.value })}
                className="w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-400"
                placeholder="Search tasks"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm text-slate-400">Status</label>
              <select
                value={query.status}
                onChange={(e) => setQuery({ ...query, status: e.target.value })}
                className="w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-400"
              >
                <option value="">All</option>
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
            <div>
              <label className="mb-2 block text-sm text-slate-400">Priority</label>
              <select
                value={query.priority}
                onChange={(e) => setQuery({ ...query, priority: e.target.value })}
                className="w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-400"
              >
                <option value="">All</option>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>
            <div>
              <label className="mb-2 block text-sm text-slate-400">Sort by due date</label>
              <select
                value={query.sort}
                onChange={(e) => setQuery({ ...query, sort: e.target.value })}
                className="w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-400"
              >
                <option value="">Newest</option>
                <option value="asc">Earliest</option>
                <option value="desc">Latest</option>
              </select>
            </div>
            <button
              type="button"
              onClick={() => setQuery({ search: '', status: '', priority: '', sort: '' })}
              className="w-full rounded-full bg-white/5 px-4 py-3 text-sm font-semibold text-slate-100 transition hover:bg-white/10"
            >
              Reset filters
            </button>
          </div>
        </aside>
      </div>

      <div className="rounded-[2rem] border border-white/10 bg-slate-900/90 p-6 shadow-glass backdrop-blur-xl">
        <h2 className="mb-5 text-xl font-semibold text-white">Your Tasks</h2>

        {loading ? (
          <Loader />
        ) : error ? (
          <div className="rounded-3xl border border-rose-500/20 bg-rose-500/10 p-5 text-rose-100">{error}</div>
        ) : tasks.length === 0 ? (
          <div className="rounded-3xl border border-white/10 bg-white/5 p-10 text-slate-300">No tasks found. Add a new task to get started.</div>
        ) : (
          <div className="space-y-4">
            {tasks.map((task) => (
              <div key={task._id} className="rounded-3xl border border-white/10 bg-slate-950/80 p-5 shadow-glass transition hover:-translate-y-1">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-[0.3em] text-slate-500">{task.priority} priority</p>
                    <h3 className="mt-2 text-2xl font-semibold text-white">{task.title}</h3>
                    <p className="mt-2 text-sm text-slate-400">{task.description || 'No description provided.'}</p>
                  </div>
                  <div className="space-y-2 text-right text-sm">
                    <p className="rounded-full bg-slate-950/80 px-3 py-1 text-slate-300">Status: {task.status}</p>
                    <p className="rounded-full bg-slate-950/80 px-3 py-1 text-slate-300">Due: {new Date(task.dueDate).toLocaleDateString()}</p>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-3">
                  <button
                    onClick={() => startEdit(task)}
                    className="rounded-full bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(task._id)}
                    className="rounded-full bg-rose-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-400"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {showForm && (
        <TaskForm selectedTask={selectedTask} onClose={closeForm} onSaved={() => fetchTasks()} />
      )}
    </div>
  );
};

export default Tasks;
