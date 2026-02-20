import { useRouter } from 'next/router';
import Head from 'next/head';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { getArticle, getCategories, getSettings } from '../../lib/api';

export default function Article({ article, categories, settings }) {
  const router = useRouter();
  if (router.isFallback) return <div>Loading...</div>;

  return (
    <div className="flex flex-col min-h-screen">
      <Head>
        <title>{article.meta_title || article.title}</title>
        <meta name="description" content={article.meta_description || article.excerpt} />
        {article.schema_json && (
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: article.schema_json }} />
        )}
      </Head>

      <Header categories={categories} siteName={settings.site_name} />

      <main className="flex-grow container mx-auto px-4 py-8">
        <article className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-8">
          <header className="mb-8">
            <h1 className="text-4xl font-bold mb-4 text-gray-900">{article.title}</h1>
            <div className="flex items-center text-gray-500 text-sm space-x-4">
              <span>{new Date(article.published_at).toLocaleDateString()}</span>
              <span>{article.is_ai_generated ? 'AI News Desk' : 'Editor'}</span>
              <span>{article.Category?.name}</span>
            </div>
          </header>

          {article.featured_image && (
            <img 
              src={article.featured_image} 
              alt={article.image_alt || article.title} 
              className="w-full h-96 object-cover rounded-lg mb-8"
            />
          )}

          <div 
            className="prose lg:prose-xl max-w-none text-gray-800 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />

          <div className="mt-12 pt-8 border-t">
            <h3 className="text-2xl font-bold mb-4">Comments</h3>
            <p className="text-gray-500 italic">Comments are closed for this article.</p>
          </div>
        </article>
      </main>

      <Footer categories={categories} siteName={settings.site_name} />
    </div>
  );
}

export async function getServerSideProps({ params }) {
  try {
    const [articleRes, categoriesRes, settingsRes] = await Promise.all([
      getArticle(params.slug),
      getCategories(),
      getSettings()
    ]);

    return {
      props: {
        article: articleRes.data,
        categories: categoriesRes.data,
        settings: settingsRes.data
      }
    };
  } catch (error) {
    return {
      notFound: true
    };
  }
}
