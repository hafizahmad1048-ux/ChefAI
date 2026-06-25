import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="flex min-h-[calc(100vh-160px)] items-center justify-center text-center">
      <div className="glass-panel max-w-lg p-8">
        <p className="text-7xl font-black text-orange-200">404</p>
        <h1 className="mt-4 text-3xl font-black">Page not found</h1>
        <p className="mt-3 text-slate-400">The page you are looking for does not exist.</p>
        <Link to="/dashboard" className="primary-btn mt-6">Go to Dashboard</Link>
      </div>
    </div>
  );
};

export default NotFound;
