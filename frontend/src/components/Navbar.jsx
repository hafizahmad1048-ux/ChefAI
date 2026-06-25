import { ChefHat, LogOut, Sparkles, Utensils } from 'lucide-react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const Navbar = () => {
  const { isAuthenticated, logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navLinkClass = ({ isActive }) =>
    `rounded-full px-4 py-2 text-sm font-medium transition ${
      isActive ? 'bg-white text-slate-950' : 'text-slate-300 hover:bg-white/10 hover:text-white'
    }`;

  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/dashboard" className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-orange-400 to-rose-500 shadow-glow">
            <ChefHat className="h-6 w-6" />
          </div>
          <div>
            <p className="text-lg font-black tracking-tight">ChefAI</p>
            <p className="hidden text-xs text-slate-400 sm:block">Cook smarter with AI</p>
          </div>
        </Link>

        {isAuthenticated ? (
          <div className="flex items-center gap-2">
            <nav className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 p-1 sm:flex">
              <NavLink to="/dashboard" className={navLinkClass}>
                <span className="inline-flex items-center gap-2"><Sparkles className="h-4 w-4" /> Generate</span>
              </NavLink>
              <NavLink to="/my-recipes" className={navLinkClass}>
                <span className="inline-flex items-center gap-2"><Utensils className="h-4 w-4" /> My Recipes</span>
              </NavLink>
            </nav>

            <div className="hidden max-w-[180px] truncate rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-300 md:block">
              {user?.email}
            </div>

            <button onClick={handleLogout} className="secondary-btn !rounded-full !px-4 !py-2" type="button">
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Link className="secondary-btn !rounded-full !px-4 !py-2" to="/login">Login</Link>
            <Link className="primary-btn !rounded-full !px-4 !py-2" to="/signup">Signup</Link>
          </div>
        )}
      </div>

      {isAuthenticated && (
        <nav className="mx-auto flex max-w-7xl gap-2 px-4 pb-4 sm:hidden">
          <NavLink to="/dashboard" className={navLinkClass}>Generate</NavLink>
          <NavLink to="/my-recipes" className={navLinkClass}>My Recipes</NavLink>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
