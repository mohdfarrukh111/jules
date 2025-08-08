"use client";

import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';

const Header = () => {
  const { isLoggedIn, logout } = useAuth();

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
          {isLoggedIn && (
            <Link href="/history" className="text-gray-600 hover:text-gray-800">Upload History</Link>
          )}
          <Link href="/contact" className="text-gray-600 hover:text-gray-800">Contact / Support</Link>
        </nav>
        <div className="flex items-center space-x-4">
          {isLoggedIn ? (
            <button onClick={logout} className="text-gray-600 hover:text-gray-800">
              Logout
            </button>
          ) : (
            <>
              <Link href="/login" className="text-gray-600 hover:text-gray-800">Login</Link>
              <Link href="/signup" className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded">
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
