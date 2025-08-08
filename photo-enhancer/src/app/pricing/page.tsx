import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Pricing Plans - PhotoEnhancer AI',
  description: 'Choose the plan that works for you. From a free trial to our premium subscription with unlimited enhancements and HD downloads.',
};

const CheckIcon = () => (
  <svg className="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
  </svg>
);

export default function PricingPage() {
  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-4xl font-bold text-center mb-4">Our Pricing Plans</h1>
      <p className="text-xl text-center text-gray-600 mb-12">Choose the plan that's right for you.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Free Plan */}
        <div className="border border-gray-200 rounded-lg p-8">
          <h2 className="text-3xl font-semibold">Free</h2>
          <p className="text-gray-500 mt-2">For casual users</p>
          <p className="text-5xl font-bold mt-6">$0<span className="text-xl font-normal text-gray-500">/month</span></p>
          <ul className="mt-8 space-y-4">
            <li className="flex items-center"><CheckIcon /><span className="ml-3">5 free enhancements per day</span></li>
            <li className="flex items-center"><CheckIcon /><span className="ml-3">Standard quality downloads</span></li>
            <li className="flex items-center"><CheckIcon /><span className="ml-3">Basic enhancement tools</span></li>
          </ul>
          <button className="w-full mt-8 py-3 px-6 border border-transparent rounded-md text-lg font-medium text-white bg-blue-600 hover:bg-blue-700">Get Started</button>
        </div>

        {/* Premium Plan */}
        <div className="border-2 border-blue-500 rounded-lg p-8 relative">
          <span className="absolute top-0 -translate-y-1/2 bg-blue-500 text-white text-sm font-semibold px-3 py-1 rounded-full">Most Popular</span>
          <h2 className="text-3xl font-semibold">Premium</h2>
          <p className="text-gray-500 mt-2">For professionals and enthusiasts</p>
          <p className="text-5xl font-bold mt-6">$9.99<span className="text-xl font-normal text-gray-500">/month</span></p>
          <ul className="mt-8 space-y-4">
            <li className="flex items-center"><CheckIcon /><span className="ml-3">Unlimited enhancements</span></li>
            <li className="flex items-center"><CheckIcon /><span className="ml-3">HD and original size downloads</span></li>
            <li className="flex items-center"><CheckIcon /><span className="ml-3">Access to all enhancement tools</span></li>
            <li className="flex items-center"><CheckIcon /><span className="ml-3">No watermarks</span></li>
            <li className="flex items-center"><CheckIcon /><span className="ml-3">Upload history</span></li>
          </ul>
          <button className="w-full mt-8 py-3 px-6 border border-transparent rounded-md text-lg font-medium text-white bg-blue-600 hover:bg-blue-700">Go Premium</button>
        </div>
      </div>

      <div className="mt-16 text-center">
        <p className="text-gray-600">All payments are securely processed. You can cancel your subscription at any time.</p>
      </div>
    </div>
  );
}
