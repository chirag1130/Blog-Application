import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import BlogCard from '../components/BlogCard';
import { Plus } from 'lucide-react';

const MyBlogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user } = useAuth();

  useEffect(() => {
    const fetchMyBlogs = async () => {
      try {
        const response = await api.get('/blogs/my');
        setBlogs(response.data);
      } catch (err) {
        setError('Failed to fetch your blogs');
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchMyBlogs();
    }
  }, [user]);

  const handleDelete = async (blogId) => {
    if (window.confirm('Are you sure you want to delete this blog?')) {
      try {
        await api.delete(`/blogs/${blogId}`);
        setBlogs(blogs.filter(blog => blog._id !== blogId));
      } catch (err) {
        alert(err.response?.data?.message || 'Failed to delete blog');
      }
    }
  };

  if (loading) return <div className="text-center py-24 text-slate-400 font-medium">Loading your dashboard...</div>;
  if (error) return <div className="text-center py-24 text-red-500 font-medium">{error}</div>;

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">My Blogs</h1>
          <p className="text-slate-400 text-sm font-medium">Manage and edit your published articles</p>
        </div>
        <Link 
          to="/create-blog" 
          className="gradient-btn text-white px-4 py-2.5 rounded-xl text-sm font-bold shadow-sm shadow-blue-500/10 flex items-center gap-1.5 self-start sm:self-auto"
        >
          <Plus size={16} /> Write Blog
        </Link>
      </div>

      {blogs.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl shadow-premium border border-slate-100/80 flex flex-col items-center justify-center space-y-3">
          <p className="text-slate-400 font-medium text-base">You haven't written any blogs yet.</p>
          <Link 
            to="/create-blog" 
            className="text-blue-600 hover:underline font-bold text-sm"
          >
            Create your first blog
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogs.map(blog => (
            <BlogCard 
              key={blog._id} 
              blog={blog} 
              isOwner={true}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBlogs;