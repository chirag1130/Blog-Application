import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const EditBlog = () => {
  const [formData, setFormData] = useState({ title: '', content: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const response = await api.get(`/blogs/${id}`);
        const blog = response.data;
        
        if (blog.author?._id !== user.userId && blog.author !== user.userId) {
          navigate('/my-blogs');
          return;
        }

        setFormData({ title: blog.title, content: blog.content });
      } catch (err) {
        setError('Failed to fetch blog details');
      } finally {
        setFetching(false);
      }
    };

    fetchBlog();
  }, [id, user, navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.title.trim().length < 3) {
      return setError('Title must be at least 3 characters long');
    }
    if (formData.content.trim().length < 10) {
      return setError('Content must be at least 10 characters long');
    }

    setLoading(true);

    try {
      await api.put(`/blogs/${id}`, {
        title: formData.title.trim(),
        content: formData.content.trim()
      });
      navigate('/my-blogs');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update blog. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) return <div className="text-center py-20 text-slate-400 font-medium">Loading blog data...</div>;
  if (error) return <div className="text-center py-20 text-red-500 font-medium">{error}</div>;

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white p-8 md:p-10 rounded-3xl shadow-premium border border-slate-100/80">
        <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-8">Edit Blog</h1>
        
        {error && <div className="bg-red-50/70 border border-red-100 text-red-500 p-3.5 rounded-xl text-xs font-semibold mb-6">{error}</div>}
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Blog Title</label>
            <input 
              type="text" 
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="w-full px-4 py-3.5 text-base md:text-lg border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all duration-200 font-semibold"
              required
            />
          </div>
          
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Content</label>
            <textarea 
              name="content"
              value={formData.content}
              onChange={handleChange}
              rows={12}
              className="w-full px-4 py-3.5 text-sm md:text-base border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all duration-200 resize-y"
              required
            />
          </div>
          
          <div className="flex justify-end gap-3 pt-6 border-t border-slate-50">
            <button 
              type="button" 
              onClick={() => navigate(-1)}
              className="px-5 py-2.5 text-slate-500 font-semibold hover:bg-slate-50 rounded-xl text-sm transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              disabled={loading}
              className="px-6 py-2.5 gradient-btn text-white font-bold rounded-xl text-sm shadow-md shadow-blue-500/10 disabled:opacity-70 flex justify-center min-w-[120px]"
            >
              {loading ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditBlog;