import Link from 'next/link';

const Header = () => {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center">
          <Link href="/" className="text-2xl font-bold text-gray-800">
            PhotoEnhancer
          </Link>
        </div>
        <nav className="hidden md:flex items-center space-x-6">
          <Link href="/" className="text-gray-600 hover:text-gray-800">Home</Link>
          <Link href="/enhance" className="text-gray-600 hover:text-gray-800">Enhance Photo</Link>
          <Link href="/how-it-works" className="text-gray-600 hover:text-gray-800">How It Works</Link>
          <Link href="/pricing" className="text-gray-600 hover:text-gray-800">Pricing</Link>
          <Link href="/contact" className="text-gray-600 hover:text-gray-800">Contact / Support</Link>
        </nav>
        <div className="flex items-center space-x-4">
          {/* The Login/Signup buttons can be added back here if needed, but the prompt was to ignore auth */}
        </div>
      </div>
    </header>
  );
};

export default Header;
