import { useState, useEffect } from 'react';
import api from '../services/api';
import BlogCard from '../components/BlogCard';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user } = useAuth();

  const fetchBlogs = async () => {
    try {
      const response = await api.get('/blogs');
      setBlogs(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch blogs');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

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

  if (loading) return <div className="text-center py-24 text-slate-400 font-medium">Loading articles...</div>;
  if (error) return <div className="text-center py-24 text-red-500 font-medium">{error}</div>;

  return (
    <div className="space-y-12">
      <div className="text-center space-y-3 py-6">
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
          Explore <span className="gradient-text">Recent Articles</span>
        </h1>
        <p className="text-slate-500 max-w-lg mx-auto text-sm md:text-base leading-relaxed">
          Discover fresh ideas, perspectives, and design concepts shared by developers worldwide.
        </p>
      </div>

      {blogs.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl shadow-premium border border-slate-100/80">
          <p className="text-slate-400 font-medium text-base">No blogs found. Be the first to write one!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogs.map(blog => {
            const isOwner = user && (blog.author?._id === user.userId || blog.author === user.userId);
            return (
              <BlogCard 
                key={blog._id} 
                blog={blog} 
                isOwner={isOwner} 
                onDelete={handleDelete}
              />
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Home;