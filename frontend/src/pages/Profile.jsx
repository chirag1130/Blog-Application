import { useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Mail, BookOpen } from 'lucide-react';

const Profile = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({ totalBlogs: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserStats = async () => {
      try {
        const response = await api.get('/blogs/my');
        setStats({ totalBlogs: response.data.length });
      } catch (error) {
        console.error('Error fetching user stats:', error);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchUserStats();
    }
  }, [user]);

  if (!user) return <div className="text-center py-20 text-slate-400 font-medium">Please log in to view your profile.</div>;
  if (loading) return <div className="text-center py-20 text-slate-400 font-medium">Loading profile...</div>;

  return (
    <div className="max-w-2xl mx-auto py-4">
      <div className="bg-white p-8 md:p-10 rounded-3xl shadow-premium border border-slate-100/80">
        <div className="flex flex-col items-center text-center pb-8 border-b border-slate-100">
          <div className="w-24 h-24 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-500 text-white flex items-center justify-center font-bold text-4xl mb-5 shadow-lg shadow-blue-500/25">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">{user.name}</h1>
          <p className="text-slate-400 text-sm font-medium mt-1">Creative Writer & Creator</p>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex items-center gap-4 p-5 bg-slate-50/50 border border-slate-100 rounded-2xl hover:bg-slate-50 transition-colors">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
              <Mail size={20} />
            </div>
            <div className="text-left">
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Email Address</p>
              <p className="text-slate-900 text-sm font-semibold truncate max-w-[180px]">{user.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-5 bg-slate-50/50 border border-slate-100 rounded-2xl hover:bg-slate-50 transition-colors">
            <div className="p-3 bg-green-50 text-green-600 rounded-xl">
              <BookOpen size={20} />
            </div>
            <div className="text-left">
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Articles Published</p>
              <p className="text-slate-900 text-sm font-semibold">{stats.totalBlogs} Posts</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;