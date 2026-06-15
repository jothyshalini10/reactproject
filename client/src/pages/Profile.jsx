import { useAuth } from '../context/AuthContext.jsx';
import Card from '../components/Card.jsx';

const Profile = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-5 py-8">
      <div className="rounded-[2rem] border border-white/10 bg-slate-900/90 p-8 shadow-glass backdrop-blur-xl">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Profile</p>
        <h1 className="mt-2 text-3xl font-semibold text-white">Account details</h1>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <Card>
            <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Name</p>
            <p className="mt-4 text-xl font-semibold text-white">{user?.name}</p>
          </Card>
          <Card>
            <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Email</p>
            <p className="mt-4 text-xl font-semibold text-white">{user?.email}</p>
          </Card>
          <Card>
            <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Member since</p>
            <p className="mt-4 text-xl font-semibold text-white">{new Date().toLocaleDateString()}</p>
          </Card>
        </div>
      </div>

      <Card className="bg-gradient-to-br from-slate-900/80 via-slate-950/90 to-cyan-950/95">
        <h2 className="text-xl font-semibold text-white">Tips</h2>
        <p className="mt-3 text-slate-300">Use the tasks page to add deadlines, set priority, and keep your workflow organized. Edit task statuses to track progress and stay on top of deadlines.</p>
      </Card>
    </div>
  );
};

export default Profile;
