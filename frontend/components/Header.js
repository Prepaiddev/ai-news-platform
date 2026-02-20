import Link from 'next/link';

export default function Header({ categories, siteName }) {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-blue-600">
          {siteName || 'AI News'}
        </Link>
        <nav className="hidden md:flex space-x-6">
          {categories.map((cat) => (
            <Link key={cat.id} href={`/category/${cat.slug}`} className="text-gray-700 hover:text-blue-600">
              {cat.name}
            </Link>
          ))}
        </nav>
        <button className="md:hidden">Menu</button>
      </div>
    </header>
  );
}
