import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import { Calendar, User as UserIcon, ArrowLeft, Clock } from 'lucide-react';

const BlogDetails = () => {
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { id } = useParams();

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const response = await api.get(`/blogs/${id}`);
        setBlog(response.data);
      } catch (err) {
        setError('Blog not found or failed to load.');
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [id]);

  if (loading) return <div className="text-center py-24 text-slate-400 font-medium">Loading article...</div>;
  
  if (error || !blog) return (
    <div className="text-center py-24">
      <h2 className="text-2xl font-bold text-slate-900 mb-2">Oops!</h2>
      <p className="text-red-500 mb-6 font-medium">{error}</p>
      <Link to="/" className="text-blue-600 hover:underline font-bold text-sm">Return to Home</Link>
    </div>
  );

  const publishedDate = new Date(blog.createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const updatedDate = new Date(blog.updatedAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const isEdited = blog.updatedAt && blog.createdAt !== blog.updatedAt;

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <Link to="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-blue-600 transition-colors font-semibold text-sm">
        <ArrowLeft size={16} /> Back to blogs
      </Link>
      
      <article className="bg-white p-8 md:p-12 rounded-3xl shadow-premium border border-slate-100/80">
        <header className="mb-10 text-center space-y-4">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight tracking-tight">
            {blog.title}
          </h1>
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-slate-400 font-semibold">
            <span className="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1 rounded-lg">
              <UserIcon size={14} className="text-slate-400" />
              {blog.author?.name || 'Unknown Author'}
            </span>
            <span className="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1 rounded-lg">
              <Calendar size={14} className="text-slate-400" />
              Published: {publishedDate}
            </span>
            {isEdited && (
              <span className="flex items-center gap-1.5 bg-blue-50/50 text-blue-600 px-2.5 py-1 rounded-lg">
                <Clock size={14} />
                Updated: {updatedDate}
              </span>
            )}
          </div>
        </header>
        
        <div className="prose prose-slate max-w-none text-slate-600 whitespace-pre-wrap leading-relaxed text-sm md:text-base">
          {blog.content}
        </div>
      </article>
    </div>
  );
};

export default BlogDetails;