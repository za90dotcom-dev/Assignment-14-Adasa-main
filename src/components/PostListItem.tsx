import { Link } from 'react-router-dom';
import type { Post } from '../lib/types';

interface PostListItemProps {
  post: Post;
}

export function PostListItem({ post }: PostListItemProps) {
  return (
    <Link
      to={`/blog/${post.slug}`}
      className="group flex flex-col sm:flex-row gap-5 bg-[#111] rounded-2xl overflow-hidden border border-white/5 hover:border-orange-500/30 transition-all duration-300 p-5"
    >
      <div className="relative overflow-hidden rounded-xl sm:w-64 shrink-0">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-48 sm:h-40 object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 right-3 px-3 py-1 bg-orange-500/90 text-white text-xs font-medium rounded-full">
          {post.category}
        </div>
      </div>
      <div className="flex flex-col justify-center flex-1 min-w-0">
        <div className="flex items-center gap-3 text-xs text-gray-400 mb-2">
          <span className="flex items-center gap-1">
            <i className="fa-regular fa-clock text-xs" aria-hidden="true" />
            {post.readTime}
          </span>
          <span>•</span>
          <span>{new Date(post.date).toLocaleDateString('ar-EG', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
        </div>
        <h3 className="text-lg font-bold text-white group-hover:text-orange-500 transition-colors mb-2">
          {post.title}
        </h3>
        <p className="text-gray-400 text-sm line-clamp-2 mb-3">{post.excerpt}</p>
        <div className="flex items-center gap-3">
          <img
            src={post.author.avatar}
            alt={post.author.name}
            className="w-8 h-8 rounded-full object-cover border-2 border-white/10"
          />
          <div>
            <p className="text-white text-sm font-medium">{post.author.name}</p>
            <p className="text-gray-500 text-xs">{post.author.role}</p>
          </div>
        </div>
      </div>
    </Link>
  );
}
