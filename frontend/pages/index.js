import Head from 'next/head';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ArticleCard from '../components/ArticleCard';
import { getArticles, getCategories, getSettings } from '../lib/api';

export default function Home({ articles, categories, settings }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Head>
        <title>{settings.site_name || 'AI News'} - Automated Magazine</title>
        <meta name="description" content="AI Generated News Platform" />
      </Head>

      <Header categories={categories} siteName={settings.site_name} />

      <main className="flex-grow container mx-auto px-4 py-8">
        {/* Hero Section */}
        {articles.length > 0 && (
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-6 border-b pb-2">Top Stories</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {articles.slice(0, 3).map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          </section>
        )}

        {/* Latest News */}
        <section>
          <h2 className="text-2xl font-bold mb-6">Latest Updates</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {articles.slice(3).map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </section>
      </main>

      <Footer categories={categories} siteName={settings.site_name} />
    </div>
  );
}

export async function getServerSideProps() {
  try {
    const [articlesRes, categoriesRes, settingsRes] = await Promise.all([
      getArticles(1),
      getCategories(),
      getSettings()
    ]);

    return {
      props: {
        articles: articlesRes.data.articles,
        categories: categoriesRes.data,
        settings: settingsRes.data
      }
    };
  } catch (error) {
    return {
      props: {
        articles: [],
        categories: [],
        settings: {}
      }
    };
  }
}
