import Link from 'next/link';

export default function ArticleCard({ article }) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      {article.featured_image && (
        <img 
          src={article.featured_image} 
          alt={article.image_alt || article.title} 
          className="w-full h-48 object-cover"
        />
      )}
      <div className="p-4">
        {article.Category && (
          <span className="text-xs font-bold text-blue-500 uppercase">{article.Category.name}</span>
        )}
        <Link href={`/article/${article.slug}`}>
          <h2 className="text-xl font-bold mt-2 hover:text-blue-700">{article.title}</h2>
        </Link>
        <p className="text-gray-600 mt-2 line-clamp-3 text-sm">{article.excerpt}</p>
        <div className="mt-4 flex justify-between items-center text-xs text-gray-500">
          <span>{new Date(article.published_at || article.created_at).toLocaleDateString()}</span>
          <span>{article.is_ai_generated ? 'AI Desk' : 'Editor'}</span>
        </div>
      </div>
    </div>
  );
}
