"use client";

import { useState, useCallback } from 'react';
import ImageComparator from './ImageComparator';

export default function EnhanceTool() {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [enhancedUrl, setEnhancedUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleFile = useCallback((file: File) => {
    setError(null);
    setEnhancedUrl(null);
    const validTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      setError('Invalid file type. Please upload a JPG, PNG, or WebP image.');
      return;
    }

    if (file.size > 10 * 1024 * 1024) { // 10MB
      setError('File is too large. Maximum size is 10MB.');
      return;
    }

    setUploadedFile(file);
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
  }, []);

  const simulateEnhancement = () => {
    if (!previewUrl) return;
    setIsLoading(true);
    setTimeout(() => {
      setEnhancedUrl(previewUrl); // In a real app, this would be the URL of the enhanced image
      setIsLoading(false);
    }, 2000); // Simulate 2-second processing time
  };

  const handleDownload = () => {
    if (!enhancedUrl) return;
    const link = document.createElement('a');
    link.href = enhancedUrl;
    link.download = `enhanced-${uploadedFile?.name || 'image.png'}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const onDrop = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const file = event.dataTransfer.files[0];
    if (file) {
      handleFile(file);
    }
  }, [handleFile]);

  const onDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
  };

  const onFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      handleFile(file);
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold">Photo Enhancement Tool</h1>
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <div className="bg-gray-100 p-4 rounded-lg">
            <h2 className="text-xl font-bold mb-4">Enhancement Options</h2>
            <div className="space-y-4">
              <button onClick={simulateEnhancement} disabled={isLoading || !previewUrl} className="w-full bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 disabled:bg-gray-400">
                {isLoading ? 'Enhancing...' : 'Auto Enhance'}
              </button>
              {/* Add more enhancement options here as buttons or toggles */}
              <div className="flex justify-between items-center">
                <label>Brightness / Contrast</label>
                <input type="range" className="w-1/2" />
              </div>
              <div className="flex justify-between items-center">
                <label>Sharpness</label>
                <input type="range" className="w-1/2" />
              </div>
              <div className="flex justify-between items-center">
                <label>Noise Reduction</label>
                <input type="range" className="w-1/2" />
              </div>
               <div className="flex justify-between items-center">
                <label htmlFor="face-beautification">Face Beautification</label>
                <input type="checkbox" id="face-beautification" />
              </div>
            </div>

            {enhancedUrl && (
              <div className="mt-8">
                <h2 className="text-xl font-bold mb-4">Download</h2>
                <button onClick={handleDownload} className="w-full bg-green-500 text-white py-2 px-4 rounded hover:bg-green-600">
                  Download Now
                </button>
              </div>
            )}
          </div>
        </div>
        <div className="md:col-span-2">
          <div className="bg-gray-100 p-4 rounded-lg min-h-[400px] flex items-center justify-center">
            {!previewUrl && (
              <div
                onDrop={onDrop}
                onDragOver={onDragOver}
                className="border-2 border-dashed border-gray-400 rounded-lg p-8 text-center"
              >
                <p>Drag & drop your photo here</p>
                <p className="my-2">or</p>
                <input type="file" onChange={onFileChange} accept="image/jpeg,image/png,image/webp" className="hidden" id="file-upload" />
                <label htmlFor="file-upload" className="cursor-pointer bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600">
                  Browse Files
                </label>
                <p className="text-xs text-gray-500 mt-4">Max file size: 10MB. Formats: JPG, PNG, WebP.</p>
                <p className="text-xs text-gray-500 mt-1">Do not upload copyrighted content.</p>
              </div>
            )}

            {error && <p className="text-red-500 mt-4">{error}</p>}

            {previewUrl && !enhancedUrl && !isLoading && (
              <img src={previewUrl} alt="Uploaded preview" className="max-w-full h-auto rounded-lg" />
            )}

            {isLoading && (
              <div className="text-center">
                <p className="text-xl">Enhancing your photo, please wait...</p>
                {/* You can add a spinner here */}
              </div>
            )}

            {previewUrl && enhancedUrl && (
              <ImageComparator beforeImage={previewUrl} afterImage={enhancedUrl} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
