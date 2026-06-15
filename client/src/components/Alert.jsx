const Alert = ({ message }) => {
  if (!message) return null;

  return (
    <div className="rounded-3xl border border-rose-400/30 bg-rose-500/10 p-4 text-sm text-rose-100 shadow-glass">
      {message}
    </div>
  );
};

export default Alert;
