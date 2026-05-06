'use client';

import { useState } from 'react';
import UploadForm from '@/components/UploadForm';
import ResultsDisplay from '@/components/ResultsDisplay';

interface ProcessingResult {
  caption: string;
  objects: Array<{
    label: string;
    score: number;
    box?: {
      xmin: number;
      ymin: number;
      xmax: number;
      ymax: number;
    };
  }>;
  imageUrl: string;
  processingTime: number;
}

export default function Home() {
  const [result, setResult] = useState<ProcessingResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = async (file: File) => {
    setLoading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append('image', file);

      const startTime = Date.now();
      const response = await fetch('/api/process-image', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to process image');
      }

      const data = await response.json();
      const processingTime = Date.now() - startTime;

      setResult({
        ...data,
        processingTime,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 mb-2">
            Image Analysis
          </h1>
          <p className="text-gray-600 text-lg">
            Upload an image to detect objects and generate captions
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Upload Section */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <UploadForm
              onUpload={handleImageUpload}
              loading={loading}
              error={error}
            />
          </div>

          {/* Results Section */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            {loading && (
              <div className="flex items-center justify-center h-full">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mb-4 mx-auto"></div>
                  <p className="text-gray-600">Processing image...</p>
                </div>
              </div>
            )}

            {result && !loading && (
              <ResultsDisplay result={result} />
            )}

            {!result && !loading && (
              <div className="flex items-center justify-center h-full">
                <p className="text-gray-400 text-center">
                  Upload an image to see results here
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-gray-600 text-sm">
          <p>Using YOLOv8 for object detection and BLIP for image captioning</p>
        </div>
      </div>
    </main>
  );
}
