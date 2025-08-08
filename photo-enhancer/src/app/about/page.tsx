import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us - PhotoEnhancer AI',
  description: 'Learn about the team and mission behind PhotoEnhancer AI. We are passionate about using artificial intelligence to make photo editing accessible to everyone.',
};

export default function AboutUsPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold text-center mb-12">About PhotoEnhancer AI</h1>
      <div className="prose lg:prose-xl mx-auto">
        <p>
          Welcome to PhotoEnhancer AI, your new favorite tool for bringing your photos to life. We believe that everyone should be able to create beautiful, high-quality images without needing to be a professional photo editor or spending hours with complicated software.
        </p>
        <h2>Our Mission</h2>
        <p>
          Our mission is simple: to make advanced photo enhancement technology accessible to everyone. We use state-of-the-art artificial intelligence to analyze and improve your photos, correcting colors, sharpening details, and reducing noise, all with a single click.
        </p>
        <h2>Our Team</h2>
        <p>
          We are a small, passionate team of software engineers, AI researchers, and designers who are excited about the future of photography and artificial intelligence. We are dedicated to building a tool that is not only powerful but also simple and intuitive to use.
        </p>
        <p>
          Thank you for using PhotoEnhancer AI. We're excited to see what you create!
        </p>
      </div>
    </div>
  );
}
