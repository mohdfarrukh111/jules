import Link from 'next/link';

export default function Home() {
  return (
    <section className="text-center py-20">
      <h1 className="text-5xl font-bold">Enhance Your Photos with 1 Click!</h1>
      <p className="text-xl text-gray-600 mt-4">
        AI-powered photo enhancement tool to sharpen, brighten, and restore images instantly.
      </p>
      <div className="mt-8">
        <Link href="/enhance" className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-8 rounded-full text-lg">
          Try It Now – It’s Free!
        </Link>
      </div>
      <div className="mt-4 text-sm text-gray-500">
        <span>No signup required</span>
        <span className="mx-2">|</span>
        <span>100% secure</span>
        <span className="mx-2">|</span>
        <span>Used by 100,000+ users</span>
      </div>
      <div className="mt-12">
        {/* Placeholder for before/after comparison slider */}
        <div className="bg-gray-200 h-80 w-full max-w-4xl mx-auto rounded-lg flex items-center justify-center">
          <p className="text-gray-500">Before/After comparison demo coming soon</p>
        </div>
      </div>
    </section>
  );
}
