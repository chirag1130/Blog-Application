import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, PenSquare } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="glass-nav border-b border-slate-100 shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="text-2xl font-extrabold text-blue-600 flex items-center gap-2 tracking-tight transition-transform active:scale-95">
            <span className="bg-gradient-to-tr from-blue-600 to-indigo-500 text-white p-1.5 rounded-xl shadow-md shadow-blue-500/20">
              <PenSquare size={20} />
            </span>
            Blog<span className="text-slate-800">Sphere</span>
          </Link>

          <div className="flex items-center gap-6">
            <Link to="/" className="text-slate-600 hover:text-blue-600 transition-colors font-medium text-sm">Home</Link>
            
            {user ? (
              <>
                <Link to="/my-blogs" className="text-slate-600 hover:text-blue-600 transition-colors font-medium text-sm">My Blogs</Link>
                <Link to="/create-blog" className="text-slate-600 hover:text-blue-600 transition-colors font-medium text-sm">Write</Link>
                <div className="flex items-center gap-4 ml-2 border-l pl-4 border-slate-200">
                  <Link to="/profile" className="flex items-center gap-2 group">
                    <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white flex items-center justify-center font-bold text-sm shadow-sm transition-all duration-300">
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                    <span className="text-sm text-slate-700 font-semibold group-hover:text-blue-600 transition-colors hidden sm:inline-block">
                      {user.name}
                    </span>
                  </Link>
                  <button 
                    onClick={handleLogout}
                    className="flex items-center gap-1.5 text-slate-400 hover:text-red-500 transition-colors text-sm font-medium"
                    title="Logout"
                  >
                    <LogOut size={16} />
                  </button>
                </div>
              </>
            ) : (
              <div className="flex items-center gap-4">
                <Link to="/login" className="text-slate-600 hover:text-blue-600 transition-colors font-medium text-sm">Login</Link>
                <Link to="/register" className="gradient-btn text-white px-4 py-2 rounded-xl text-sm font-semibold transition-all shadow-sm shadow-blue-500/10">
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;