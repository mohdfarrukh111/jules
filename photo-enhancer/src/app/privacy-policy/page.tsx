import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy - PhotoEnhancer AI',
  description: 'Read our privacy policy to understand how we collect, use, and protect your data when you use PhotoEnhancer AI.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto prose lg:prose-xl">
      <h1>Privacy Policy</h1>
      <p>Last updated: {new Date().toLocaleDateString()}</p>

      <h2>1. Introduction</h2>
      <p>
        Welcome to PhotoEnhancer AI ("we", "our", "us"). We are committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website.
      </p>

      <h2>2. Information We Collect</h2>
      <p>
        We may collect information about you in a variety of ways. The information we may collect on the Site includes:
      </p>
      <ul>
        <li><strong>Personal Data:</strong> Personally identifiable information, such as your name and email address, that you voluntarily give to us when you register with the Site.</li>
        <li><strong>Uploaded Images:</strong> Images you upload for enhancement. We process these images to provide the service and delete them from our servers after a short period. We do not claim any ownership of your images.</li>
        <li><strong>Usage Data:</strong> Information our servers automatically collect when you access the Site, such as your IP address, your browser type, operating system, access times, and the pages you have viewed directly before and after accessing the Site.</li>
      </ul>

      <h2>3. Use of Your Information</h2>
      <p>
        Having accurate information about you permits us to provide you with a smooth, efficient, and customized experience. Specifically, we may use information collected about you via the Site to:
      </p>
      <ul>
        <li>Create and manage your account.</li>
        <li>Provide and deliver the service you requested.</li>
        <li>Monitor and analyze usage and trends to improve your experience with the Site.</li>
        <li>Notify you of updates to the Site.</li>
      </ul>

      <h2>4. Cookies and Web Beacons</h2>
      <p>
        We may use cookies, web beacons, tracking pixels, and other tracking technologies on the Site to help customize the Site and improve your experience.
      </p>

      <h2>5. Google AdSense</h2>
      <p>
        We use Google AdSense to display ads on our website. Google, as a third-party vendor, uses cookies to serve ads on our Site. Google's use of the DART cookie enables it to serve ads to our users based on their visit to our Site and other sites on the Internet. Users may opt out of the use of the DART cookie by visiting the Google ad and content network privacy policy.
      </p>
      <p>
        Third-party vendors, including Google, use cookies to serve ads based on a user's prior visits to your website or other websites. Google's use of advertising cookies enables it and its partners to serve ads to your users based on their visit to your sites and/or other sites on the Internet. Users may opt out of personalized advertising by visiting <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer">Ads Settings</a>.
      </p>

      <h2>6. Security of Your Information</h2>
      <p>
        We use administrative, technical, and physical security measures to help protect your personal information. While we have taken reasonable steps to secure the personal information you provide to us, please be aware that despite our efforts, no security measures are perfect or impenetrable.
      </p>

      <h2>7. Contact Us</h2>
      <p>
        If you have questions or comments about this Privacy Policy, please contact us at: support@photoenhancer.ai
      </p>
    </div>
  );
}
