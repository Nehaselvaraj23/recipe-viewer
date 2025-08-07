import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-gray-800 p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-white text-2xl font-bold hover:text-gray-300">
          Recipe Viewer
        </Link>
        <div className="space-x-4">
          <Link href="/" className="text-gray-300 hover:text-white text-lg">
            All Meals
          </Link>
          <Link href="/favorites" className="text-gray-300 hover:text-white text-lg">
            Favorite Meals
          </Link>
        </div>
      </div>
    </nav>
  );
}
