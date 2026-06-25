import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, LogIn } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext.jsx';

const Login = () => {
  const navigate = useNavigate();
  const { login, authLoading } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ email: '', password: '' });

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      await login(form.email, form.password);
      toast.success('Welcome back to ChefAI!');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed. Please try again.');
    }
  };

  return (
    <div className="mx-auto grid min-h-[calc(100vh-120px)] max-w-6xl items-center gap-10 py-10 lg:grid-cols-[1fr_0.9fr]">
      <section>
        <p className="mb-4 inline-flex rounded-full border border-orange-300/20 bg-orange-300/10 px-4 py-2 text-sm text-orange-100">
          AI Recipe Generator
        </p>
        <h1 className="text-5xl font-black tracking-tight sm:text-6xl">
          Turn your ingredients into <span className="bg-gradient-to-r from-orange-200 to-rose-300 bg-clip-text text-transparent">restaurant-style recipes</span>.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
          Login to generate recipes, save your favorites, and build your own smart cooking collection.
        </p>
      </section>

      <section className="glass-panel p-6 sm:p-8">
        <h2 className="text-3xl font-black">Login</h2>
        <p className="mt-2 text-sm text-slate-400">Enter your account details to continue.</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300" htmlFor="email">Email</label>
            <input
              id="email"
              className="input-field"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300" htmlFor="password">Password</label>
            <div className="relative">
              <input
                id="password"
                className="input-field pr-12"
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                value={form.password}
                onChange={(event) => setForm((prev) => ({ ...prev, password: event.target.value }))}
                required
              />
              <button
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-xl p-2 text-slate-400 hover:bg-white/10 hover:text-white"
                type="button"
                onClick={() => setShowPassword((value) => !value)}
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
          </div>

          <button className="primary-btn w-full" type="submit" disabled={authLoading}>
            <LogIn className="h-5 w-5" />
            {authLoading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-400">
          New to ChefAI? <Link to="/signup" className="font-semibold text-orange-200 hover:text-orange-100">Create account</Link>
        </p>
      </section>
    </div>
  );
};

export default Login;
