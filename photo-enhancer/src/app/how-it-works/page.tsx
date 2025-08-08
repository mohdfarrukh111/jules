import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'How It Works - PhotoEnhancer AI',
  description: 'Learn how to enhance your photos in just a few simple steps with our AI-powered tool. Upload, enhance, and download your improved images instantly.',
};

export default function HowItWorksPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold text-center mb-12">How It Works</h1>
      <div className="space-y-12">

        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 p-4">
            <h2 className="text-3xl font-semibold mb-4">Step 1: Upload Your Photo</h2>
            <p className="text-lg text-gray-600">
              Getting started is easy. Simply drag and drop your photo onto the upload area on our Enhance page, or click the browse button to select a file from your device. We support JPG, PNG, and WebP formats.
            </p>
          </div>
          <div className="md:w-1/2 p-4">
            <div className="bg-gray-200 h-64 rounded-lg flex items-center justify-center">
              <p className="text-gray-500">[Illustration or GIF of upload process]</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row-reverse items-center">
          <div className="md:w-1/2 p-4">
            <h2 className="text-3xl font-semibold mb-4">Step 2: Choose Enhancements</h2>
            <p className="text-lg text-gray-600">
              Our AI can automatically enhance your photo with a single click. For more control, you can manually adjust settings like brightness, contrast, and sharpness. Toggle options like Face Beautification to get the perfect look.
            </p>
          </div>
          <div className="md:w-1/2 p-4">
            <div className="bg-gray-200 h-64 rounded-lg flex items-center justify-center">
              <p className="text-gray-500">[Illustration of enhancement options]</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 p-4">
            <h2 className="text-3xl font-semibold mb-4">Step 3: Preview and Download</h2>
            <p className="text-lg text-gray-600">
              Use our interactive before-and-after slider to see the magic in real-time. Once you're happy with the result, click the "Download Now" button to save your beautifully enhanced photo to your device.
            </p>
          </div>
          <div className="md:w-1/2 p-4">
            <div className="bg-gray-200 h-64 rounded-lg flex items-center justify-center">
              <p className="text-gray-500">[Illustration of download step]</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
