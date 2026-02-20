import Link from 'next/link';

export default function Footer({ categories, siteName }) {
  return (
    <footer className="bg-gray-800 text-white mt-12 py-8">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-xl font-bold mb-4">{siteName || 'AI News'}</h3>
          <p className="text-gray-400">Automated AI News & Magazine Platform.</p>
        </div>
        <div>
          <h4 className="text-lg font-semibold mb-4">Categories</h4>
          <ul className="space-y-2">
            {categories.map((cat) => (
              <li key={cat.id}>
                <Link href={`/category/${cat.slug}`} className="text-gray-400 hover:text-white">
                  {cat.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-lg font-semibold mb-4">Legal</h4>
          <ul className="space-y-2 text-gray-400">
            <li><Link href="/privacy">Privacy Policy</Link></li>
            <li><Link href="/terms">Terms of Service</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-lg font-semibold mb-4">Newsletter</h4>
          <p className="text-gray-400 mb-4">Subscribe for daily updates.</p>
          <input type="email" placeholder="Enter email" className="w-full p-2 rounded text-black" />
          <button className="w-full mt-2 bg-blue-600 p-2 rounded hover:bg-blue-700">Subscribe</button>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-8 pt-8 border-t border-gray-700 text-center text-gray-500">
        &copy; {new Date().getFullYear()} {siteName}. All rights reserved.
      </div>
    </footer>
  );
}
