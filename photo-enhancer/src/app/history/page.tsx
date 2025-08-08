"use client";

import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Image from 'next/image';

// Mock data for recent enhancements
const mockHistory = [
  { id: 1, title: "Sunset Landscape", thumbnailUrl: "/path/to/thumb1.jpg", downloadUrl: "/path/to/image1.jpg" },
  { id: 2, title: "Family Portrait", thumbnailUrl: "/path/to/thumb2.jpg", downloadUrl: "/path/to/image2.jpg" },
  { id: 3, title: "City at Night", thumbnailUrl: "/path/to/thumb3.jpg", downloadUrl: "/path/to/image3.jpg" },
];

export default function HistoryPage() {
  const { isLoggedIn } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoggedIn) {
      router.push('/login');
    }
  }, [isLoggedIn, router]);

  if (!isLoggedIn) {
    return <p>Redirecting to login...</p>;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Your Upload History</h1>
      <div className="space-y-4">
        {mockHistory.map((item) => (
          <div key={item.id} className="flex items-center justify-between bg-white p-4 rounded-lg shadow-md">
            <div className="flex items-center">
              {/* Using a placeholder div instead of Image component for now as I don't have the images */}
              <div className="w-16 h-16 bg-gray-200 rounded-md mr-4"></div>
              <h2 className="text-lg font-semibold">{item.title}</h2>
            </div>
            <a href={item.downloadUrl} download className="bg-green-500 text-white py-2 px-4 rounded hover:bg-green-600">
              Re-download
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
