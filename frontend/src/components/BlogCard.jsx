import { Link } from 'react-router-dom';
import { Calendar, User as UserIcon, ArrowRight, Edit, Trash2 } from 'lucide-react';

const BlogCard = ({ blog, isOwner, onDelete }) => {
  const date = new Date(blog.createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });

  return (
    <div className="bg-white rounded-2xl border border-slate-100/80 overflow-hidden card-hover shadow-premium flex flex-col h-full group">
      <div className="p-6 flex-grow flex flex-col">
        <div className="flex items-center gap-3 text-xs text-slate-400 font-medium mb-4">
          <span className="flex items-center gap-1 bg-slate-50 px-2 py-1 rounded-md">
            <UserIcon size={12} className="text-slate-400" />
            {blog.author?.name || 'Unknown Author'}
          </span>
          <span className="flex items-center gap-1 bg-slate-50 px-2 py-1 rounded-md">
            <Calendar size={12} className="text-slate-400" />
            {date}
          </span>
        </div>
        
        <h3 className="text-lg font-bold text-slate-900 mb-2.5 line-clamp-2 group-hover:text-blue-600 transition-colors leading-snug">
          <Link to={`/blogs/${blog._id}`}>{blog.title}</Link>
        </h3>
        
        <p className="text-slate-500 mb-5 line-clamp-3 text-sm leading-relaxed flex-grow">
          {blog.content}
        </p>
        
        <div className="mt-auto flex items-center justify-between pt-4 border-t border-slate-50">
          <Link 
            to={`/blogs/${blog._id}`} 
            className="text-blue-600 hover:text-blue-700 text-sm font-bold flex items-center gap-1 transition-colors"
          >
            Read article <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          
          {isOwner && (
            <div className="flex gap-1">
              <Link 
                to={`/edit-blog/${blog._id}`}
                className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50/50 rounded-xl transition-colors"
                title="Edit"
              >
                <Edit size={16} />
              </Link>
              <button 
                onClick={() => onDelete(blog._id)}
                className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50/50 rounded-xl transition-colors"
                title="Delete"
              >
                <Trash2 size={16} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BlogCard;