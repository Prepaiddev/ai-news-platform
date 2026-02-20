import { useState, useEffect } from 'react';
import axios from 'axios';
import { useRouter } from 'next/router';
import Head from 'next/head';

export default function AdminDashboard() {
  const router = useRouter();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/admin/login');
      return;
    }

    const fetchStats = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/stats', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setStats(res.data);
        setLoading(false);
      } catch (err) {
        if (err.response && err.response.status === 403) {
            router.push('/admin/login');
        }
        setLoading(false);
      }
    };

    fetchStats();
  }, [router]);

  if (loading) return <div className="p-8">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-100">
      <Head><title>Admin Dashboard</title></Head>
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-gray-800 text-white min-h-screen p-4">
          <h2 className="text-2xl font-bold mb-8">Admin Panel</h2>
          <nav className="space-y-4">
            <a href="/admin" className="block p-2 bg-gray-700 rounded">Dashboard</a>
            <a href="/admin/articles" className="block p-2 hover:bg-gray-700 rounded">Articles</a>
            <a href="/admin/settings" className="block p-2 hover:bg-gray-700 rounded">Settings</a>
            <button onClick={() => { localStorage.removeItem('token'); router.push('/admin/login'); }} className="block w-full text-left p-2 hover:bg-red-700 rounded mt-8">Logout</button>
          </nav>
        </aside>

        {/* Content */}
        <main className="flex-1 p-8">
          <h1 className="text-3xl font-bold mb-8">Dashboard Overview</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-gray-500 text-sm">Total Articles</h3>
              <p className="text-3xl font-bold">{stats.totalArticles}</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-gray-500 text-sm">Published</h3>
              <p className="text-3xl font-bold text-green-600">{stats.publishedArticles}</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-gray-500 text-sm">Drafts</h3>
              <p className="text-3xl font-bold text-yellow-600">{stats.draftArticles}</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-gray-500 text-sm">Users</h3>
              <p className="text-3xl font-bold">{stats.users}</p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
